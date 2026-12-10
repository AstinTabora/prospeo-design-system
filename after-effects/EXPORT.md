# After Effects export (.prospeo-ae.jsx)

Each motion sample can ship as a single ExtendScript file that rebuilds it in AE as **editable layers**: shape and text layers, sharp-eased keyframes, sliders and expressions. It does not produce rendered pixels.

## Files
- `lib/prospeo-ae-runtime.jsx` is the shared runtime. It provides:
  - helpers: shapes, text, `keys()` + `sharp()` easing, `rise`, `enterExit`, `opacityTimes`, `addSlider`, `addTrim` draw-on, `glassEdgeShine`;
  - embedded images (`embeddedFootage`);
  - `runImport(META, build)`, which runs either a new comp or the watcher app's "import into active comp" mode.
- `src/<id>.build.jsx` holds one `build(folder)` per sample, plus any `ICON_DATA` and base64 logos it needs.
- `tools/assemble.js` is the assembler used from a design session's `run_script`. It covers SVG → AE path conversion, glyph extraction from `motion-kit.jsx`, preview-frame capture and the final file wrapper.
- `CLAUDE-CODE-BRIEF.md` is the brief for the macOS watcher app. The app lists downloaded exports with posters and frames, then imports the chosen one into AE.

## Recipe
1. Set the sample's Tweaks backdrop to **Transparent**. Previews in the export always use the transparent backdrop, never the footage.
2. Capture 1 poster and 8 frames with `rasterFrame(0.5)` at chosen times. These become JPEG data URLs: 640px for the poster, 320px for frames.
3. Read cue times from `window.OM_SCENES` (the cumulative `dur`) and the glass opacity from `TWEAK_DEFAULTS`.
4. Write `src/<id>.build.jsx` and wrap it with the runtime and the `@prospeo-ae-meta` header (see `assemble.js`).
5. Set the design preview back to the **Footage** backdrop.

## Rules learned the hard way
- **Easing:** every keyframe goes through `keys()`, which applies `sharp()` = cubic-bezier(0.6, 0, 0, 1).
- **Parenting:** set a layer's position (setValue or keys) **after** `L.parent = …`. AE converts world → parent space on parenting, and an expression that reads `value` will then be offset.
- **Glass edge:** use `glassEdgeShine` (sampled along the real rounded-rect outline). Linear Wipe highlights don't follow the curves.
- **Glass stack:** shadow (inverted-alpha matte cut-out) → adjustment-layer blur → fill at the Tweaks opacity → 2px edge base at 14% → shine top-left 100% → shine bottom-right 85%.
- **Blurred or mystery logos:** use simple solid tiles and big question marks. Avoid stacked blur effects, which break in AE.
- **Counters:** a `Count` slider drives the text. A hidden guide layer holds the final value, and its width fixes the slot so the box never resizes while counting.
- **Dynamic boxes:** a `Layout` null holds one slider per slot. A shared `GEOM` expression prelude sums the slot heights or widths, and every layer reads it.
- **Clipping:** a single disabled "List clip" layer used as the track matte for many layers (needs AE 2023+ `setTrackMatte`).
- **Images:** embed images as base64 and import them once to `~/Movies/Prospeo Motion/_assets`.
- **Fonts:** General Sans (Medium, Semibold, Regular) must be installed for text layers.
- **Icon strokes:** use the same 24-grid widths as `StrokeIcon`. If they read heavy in AE, drop ~15% (e.g. 1.4 → 1.2).

## Added with the UpLead episode
- **Builds:** twelve more under `src/`, one per graphic in the **Approved graphics: UpLead episode** table of `templates/motion-artifact/README.md`. Wrapped with `lib/prospeo-ae-runtime.jsx` by `wrapExport`, each reproduces its delivered `.prospeo-ae.jsx` byte for byte after the meta header.
- **Runtime:** the edge-shine path expression names its loop point `SP` (it was `P`). All twelve exports were assembled and imported with this version.
- **Icons:** most of these builds carry their glyphs as `ICON_DATA` (the `svgToAE` output for each `STROKE_ICONS` glyph) drawn by a local `iconFromData`, with a `Draw` slider per icon layer.
- **Fill animator:** each word is its own text layer with a text animator holding one Fill Color property, keyed from the colour to white from 0.12s to 0.42s after the word's rise starts (`just-a-lead-finder-fullscreen`).
- **Typewriter:** an Opacity text animator at 0 hides every character, and an expression on the range selector's Start reveals `floor((time − start) × cps)` characters, driven by `Start (s)` and `Characters per second` sliders. Characters keep their final positions, and the box reads the text's `sourceRectAtTime`, so it fits any line, or several, without moving (`typewriter-box`).
- **Haptic:** a null between the group and its layers with a position expression, `7 × sin(2π × 3 × q) × (1 − q)` over 0.42s; parent everything that buzzes to it (`buzzNull`).
- **Red tint flash:** a 20px-radius shape behind the row with opacity keys at +0.25s 0, +0.4s 100, +0.55s 100, +1.25s 0 relative to the hit (`tintFlash`).
- **Red glass badge:** an ellipse with a fill, a 1.5px stroke and a drop shadow, plus a `close` glyph that draws on over 0.45s (`xBadge`).
- **No box:** a graphic with no card exits through one null that drops 8px and fades over 0.25s, with each layer's opacity chained to its parent's (`exitNull`).
