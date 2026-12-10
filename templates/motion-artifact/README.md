# Claude Motion scenes

The UpLead episode graphics as they were built in a Claude Motion artifact: one timeline, one scene module per graphic, each scene a pure function of time. They are reference sources for building new graphics the same way, not a second runtime. The React kit under `templates/motion-kit/` is unchanged.

## Files

- `scenes.json`: the timeline. Sixteen scenes with their ids, durations and descriptions, 1920×1080 at 60fps on transparent.
- `base.css`: the stage styles. White glass (`.glass`), black glass (`.glass-dark`), the 2px gradient edge (`.glass-edge`), the type classes and the stroke-icon rules.
- `shared.js`: `window.PX`, the helpers every scene uses. `sharp` and `ease` (the house curve), `enter`, `rise`, `pop`, `icon` and `draw` (stroke icons with the 0.35 sub-path lag), `glass` and `mix` (colour blend). Its `ICONS` map holds the same paths as `STROKE_ICONS`.
- `scene-<id>.js`: one graphic each, registered with `kit.scene(id, { init(kit), render(t) })`. `init` builds the DOM once; `render(t)` sets every style from the time `t` in seconds, so any frame can be drawn on its own.
- `score.js`: light foley cues. The graphics sit under a voiceover, so there is no music.

The scenes load `uplead-logo.png` from the artifact's assets (`Motion/uplead-logo.png` here) and General Sans Regular, Medium and Semibold from uploaded font files.

## Conventions in the scenes

- Beats are named constants at the top of each scene, in seconds from the scene's start, with the spoken words beside them.
- A scene built as several samples keeps them all. A `*_VARIANT` constant at the top picks `'A'`, `'B'`, `'C'` or `'ALL'`; `'ALL'` shows them side by side with labels.
- The haptic is the same four-line function in each scene that uses it (`boShake`, `nfShake`, `ncShake`, `roShake`).
- White glass here is a gradient from 84% to 72% white and black glass from 31% to 19% black, which average the system's 78% and 25%.

## Starting a new graphic

Copy the scene closest to what is asked (see the UpLead table in **Motion kit**), rename its id and constants, re-cue its beats to the new line, and append it to `scenes.json`. Keep `shared.js` and `base.css` as they are.
