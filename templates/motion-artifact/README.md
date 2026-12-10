# Claude Motion scenes

The UpLead episode graphics as they were built in a Claude Motion artifact: one timeline, one scene module per graphic, each scene a pure function of time. They are reference sources for building new graphics the same way, not a second runtime. The React kit under `templates/motion-kit/` is unchanged.

## Files

- `scenes.json`: the timeline. Sixteen scenes with their ids, durations and descriptions, 1920×1080 at 60fps on transparent.
- `base.css`: the stage styles. White glass (`.glass`), black glass (`.glass-dark`), the 2px gradient edge (`.glass-edge`), the type classes and the stroke-icon rules.
- `shared.js`: `window.PX`, the helpers every scene uses. `sharp` and `ease` (the house curve), `enter`, `rise`, `pop`, `icon` and `draw` (stroke icons with the 0.35 sub-path lag), `glass` and `mix` (colour blend). Its `ICONS` map holds the same paths as `STROKE_ICONS`.
- `scene-<id>.js`: one graphic each, registered with `kit.scene(id, { init(kit), render(t) })`. `init` builds the DOM once; `render(t)` sets every style from the time `t` in seconds, so any frame can be drawn on its own.
- `score.js`: light foley cues. The graphics sit under a voiceover, so there is no music.

The scenes load `uplead-logo.png` from the artifact's assets (`templates/motion-kit/assets/uplead-logo.png` in this repository) and General Sans Regular, Medium and Semibold from uploaded font files.

## Conventions in the scenes

- Beats are named constants at the top of each scene, in seconds from the scene's start, with the spoken words beside them.
- A scene built as several samples keeps them all. A `*_VARIANT` constant at the top picks `'A'`, `'B'`, `'C'` or `'ALL'`; `'ALL'` shows them side by side with labels.
- The haptic is the same four-line function in each scene that uses it (`boShake`, `nfShake`, `ncShake`, `roShake`).
- White glass here is a gradient from 84% to 72% white and black glass from 31% to 19% black, which average the system's 78% and 25%.

## Approved graphics: UpLead episode

Built in one Claude Motion artifact and exported to After Effects. Scene source: `templates/motion-artifact/scene-<scene>.js`. AE build: `after-effects/src/<id>.build.jsx`.

| Graphic | Layout | Surface | What it does | Scene | AE id · version |
| --- | --- | --- | --- | --- | --- |
| Verified list | Fullscreen | White glass | Six contacts; Export is pressed, green checks land row by row, then a bracket labelled VERIFIED. | `list` | `uplead-verified-list` · v3 |
| Tool sprawl (Pipeline) | Fullscreen | White and black glass | Five beats over 20.9s: UpLead list, an Email sender card with a cost tag, a CSV hand-off, field mapping with two matches and two misses, then a three-tool lineup growing invoice, contract and renewal pills. | `sprawl` | `sample-ae-tool-sprawl-pipeline` · v5 |
| Filters, list, export | Lower third | White glass | Three equal boxes joined by black-glass plus circles. | `filters` | `filters-list-export-lower-third` · v1 |
| Price per contact | Fullscreen | No box | A wall of mini contact cards parts for $99, then clears to one contact beside $0.58 per contact. | `pricefloat` | `price-per-contact-fullscreen` · v1 |
| Credits don't roll over | Fullscreen | Black glass | A ten-segment credit meter: the unused half turns soft red `#FF6B6E`, chips away and is relabelled with a haptic. | `rollover` | `credits-dont-roll-over-fullscreen` · v1 |
| Commit to a full year | Floating | Black glass | One-line box, "Commit to a [calendar] full year". Twelve month boxes fill, then a Red glass lock clicks shut. | `commit` | `commit-full-year-floating` · v3 |
| Bounced email, credit back | Floating | White glass | The email row gets a Red glass (light) X, a haptic and a red tint flash; the credit balance rolls 499 to 500 with a green pill. | `bounce` | `bounced-email-credit-back-floating` · v1 |
| No sequencing, no dialer | Floating | Black glass | An UpLead card with two feature rows, each struck out with a Red glass X on its beat. | `nofeat` | `no-sequencing-no-dialer-floating` · v1 |
| Can't email or call | Floating | No box | "After [logo] UpLead gives you a contact" slides up into a header; large email and phone icons each get a Red glass X. | `nocall` | `cant-email-or-call-floating` · v2 |
| +14 conversations | Floating | Black glass | 100 dots tick in, 14 turn green `#5FD48C` as +14 counts up, then "Same list" and "Same effort". | `convos` | `plus-14-conversations-floating` · v1 |
| Just a lead finder | Fullscreen | No box, black-glass icon boxes | A two-line title with the logo and three inline icon boxes; every word uses the red fill animator. | `finder` | `just-a-lead-finder-fullscreen` · v1 |
| Typewriter box | Centred template | Black glass | Text types into a box already at full size. No dialogue. | `type` | `typewriter-box` · v4 |

Also in the scenes folder, built but not exported: `record`, `headline` and `chain` (unpicked samples for the Verified list line) and `pricelt` (a black-glass lower third for the price line).

## Starting a new graphic

Copy the scene closest to what is asked (see **Approved graphics: UpLead episode** above), rename its id and constants, re-cue its beats to the new line, and append it to `scenes.json`. Keep `shared.js` and `base.css` as they are.

## One Motion artifact per episode

1. Start a new chat with this design system attached and name it in the first message.
2. Attach the logo of the product the episode reviews.
3. Send one prompt per graphic, in script order. Each new graphic is appended to the end of the one timeline; a request for samples shows them side by side in that segment, labelled A, B, C.
4. Revise by pinning comments on the animation, pick a sample, then ask for the export. A re-export keeps the id and raises the version.

A Motion artifact has one timeline and no tabs, so episodes do not share one.
