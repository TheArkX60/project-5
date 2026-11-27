# Transcript: Spec for the first playable version (2026-11-27)

**Developer:** Read the project documents, inspect the project, and help me specify what the next version should do.

**Agent:** *(Read pitch.md, research.md, brief.md, plan.md, spec.md, breakdown.md, AGENTS.md, and commit-log.txt.)*

I've read the pitch, research, brief, plan, breakdown, spec, AGENTS.md and the commit log. I haven't edited anything.

**What the project looks like now**
- The folder holds documents only. There's no HTML, CSS, JS or audio, and no deployed link. The last commit was Nov 9 (the research notes).
- `spec.md` and `plan.md` are still blank templates.
- The pitch's Phase 2 MVP is one area with a working ghost reveal, on a public link, tested on a phone. None of it exists yet.
- Today is Nov 27, and peer review is Nov 30. That's about 3 days away, with the plan's Phase 2 and 3 work not started. This is the biggest risk, and it affects what "the next version" can reasonably mean.
- `research.md` has decisions but also three open questions: how the order is shown, how a pair is shown, and how hints work. Those can't go in the spec as settled behavior.

**What I can draft without inventing anything**
- Experience goals and the no-fail rule: no timers, no losing, nothing scary, little or no reading.
- Core behavior: tap feedback, a data-driven area, three puzzle types (discover, order, match), ghost reveal, collection indicator.
- Collection screen and replay on tap, with the static-first fallback.
- Story flow, accessibility (large touch targets, hints) and the 12-ghost puzzle table.
- Visual rules from the pitch: the palette, Fredoka and Nunito, and geometric shapes only.
- Architecture: static site, areas as data, one module per puzzle type, one state object for found ghosts. I'll offer trade-offs and you choose.

**Questions I need you to answer first**
1. **Scope of "next version":** with about 3 days to peer review, which should it be?
   - (a) One full area, 4 ghosts, with discover and order puzzles, a hint and a collection indicator, on a public link.
   - (b) The full 3 areas and 12 ghosts, as the research planned.
   - (c) Something in between, such as 2 areas.

   I recommend (a) for the Nov 30 build. The spec would describe the full game and mark what's in this version. Is that okay?
2. **Open puzzle questions:** do you want to decide how order, match and hints work now, or leave them provisional and let the first playable test settle them? I'd leave them provisional. If you want a default to try first, I can propose one.
3. **Tech structure:** are you fine with plain HTML, CSS and JS with SVG and no framework or build step, plus GitHub Pages? That's what the pitch says. I'm only checking it still stands.
4. **Saving found ghosts between visits** is stretch goal 3. Should it stay out of this spec?
5. **Hosting:** is GitHub Pages set up, or should the plan include that?

Once you answer, I'll fill in `spec.md` and show it to you for approval before anything else. I won't touch `plan.md` unless you ask.

**Developer:** 1. a. 2, what do you mean by provisional. 3, yes. 4, if it's a stretch goal, we can leave it out and wait and see. 5, I don't think it's set up. For the information, I got very busy and everyone knows that. While we still need something, there is a reason as to why it's a late start.

**Agent:** "Provisional" means I write the idea into the spec but label it as a current guess, not an approved rule. The spec would say what the player must be able to do, such as learning the order without reading. It wouldn't say how, such as pulsing lights, until you've watched someone play it. That way the spec doesn't claim something you haven't tested.

I understand about the late start. I'll scope to what can ship and leave out the apology. Here is the draft spec.

*(Wrote the Intended experience, Behavior and acceptance checks, and Architecture sections of `spec.md`. See the file for the full text.)*

I've drafted `spec.md`. Nothing in it counts as approved until you've reviewed it.

**What's in it**
- **This version:** Area 1 only, with 4 ghosts (2 discover, 2 order), a hint, and a collection indicator. It runs on a public GitHub Pages link.
- **Acceptance checks:** each behavior has a pass condition you can test. These include a new player finding every ghost without help, a real-phone test, and no reading required.
- **Open items:** I left two mechanisms undecided so the spec doesn't claim anything untested. They are how the order is shown, and how hints trigger (glow after idle time, or a button).
- **Later:** match puzzles, areas 2 and 3, the collection screen with replay, story scenes, and saving between visits.
- **Architecture (Proposed):** plain HTML, CSS and JS with SVG. Areas are data files. Each puzzle type is its own module. One `state.js` holds the found ghosts. `audio.js` handles sound.

**Things to check**
1. I kept **hints** as a core behavior in this version, since the pitch requires that nobody gets stuck. Is that right?
2. I put the fonts (Fredoka and Nunito) as "check the license". Both are Google Fonts under the SIL Open Font License, but I haven't verified that today.
3. The sound-off check is my addition. It says ghost reveals must still be noticeable without audio. Keep it or cut it?
4. **GitHub Pages isn't set up.** That belongs in the plan as the first checkpoint, so the public link exists before any content.

Once you approve the spec or tell me what to change, I can help turn it into checkpoints in `plan.md`. I won't do that until you ask.

**Developer:** I think this is good. For 3, I had wanted it to be both visual and audio. While it could work to keep it simpler for this first test, maybe we should atleast say that sound is recommended.

**Agent:** *(Edited the accessibility check in `spec.md`.)*

I updated the accessibility check in `spec.md`. It now says sound is recommended and part of the intended experience, with every tap response and ghost reveal designed to be both visual and audible. For this first test, the visual response is the minimum that must work, and sound is added where time allows. Sound-off play must still work, so a ghost find is noticeable from animation alone.

The other checks in section 1 and section 2 (sound unlocks on the first tap, and every tappable object makes a sound) now conflict slightly with "sound where time allows". Should I soften those two to match, or keep them as the target?

If you're happy with the rest, the spec is ready for your final approval. After that, I can help draft the checkpoints in `plan.md`, starting with the GitHub Pages setup, if you want.

**Developer:** Make it so it matches sound where time allows

**Agent:** *(Edited the Access and start and Tap response checks in `spec.md`.)*

I changed two lines in `spec.md` so they match "sound where time allows":
- **Access and start:** the first-tap sound rule now applies only where sound is included.
- **Tap response:** each tappable object must animate when tapped, and must make a sound only where sound has been added.

The spec is now consistent on sound. It's ready for your approval. If you want, I can draft the `plan.md` checkpoints next, starting with the GitHub Pages setup.

**Developer:** i approve. Do you think drafting plan.md should be done in another chat or in this one?

**Agent:** Use a new chat. `plan.md` says to start a fresh chat for each step so its transcript stays clean, and that's the same reason `spec.md` said so. This chat's transcript then covers only the spec work.

Before you switch:
- **Save this transcript** to `transcripts/` if you haven't. The project requires one per session.
- **Commit `spec.md`** so the approved version is recorded. I haven't committed anything, and I'll only do it if you ask.
- **Starting prompt**, from the plan template: `Read the project documents, inspect the project, and help me complete the next checkpoint.` Since the plan is still blank, you could say instead: `Read the project documents and help me draft plan.md from the approved spec.`

The new chat will find the approved spec, the open items (order display, hint trigger) and the GitHub Pages setup ready to plan.

**Developer:** ok then. commit and save transcript

**Agent:** *(Saved this transcript and committed `spec.md` and the transcript.)*
