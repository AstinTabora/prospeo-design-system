# Applying this update to the Prospeo Motion Graphics Design System

Open the design system project and ask: **"Apply ds-update from the Motion graphic UI animations project."** The assistant there should:

1. Copy everything under `ds-update/` into the design-system root, keeping paths:
   - `readme.md`, `SKILL.md` (overwrite)
   - `guidelines/motion-easing.html`, `motion-glass.html`, `motion-stroke-icons.html`, `motion-layout-zones.html` (new)
   - `templates/motion-kit/` (new: hub, 13 approved samples, primitives, assets, legacy reference)
   - `after-effects/` (new: runtime, builds, assembler, EXPORT.md, watcher brief)
2. Delete `templates/longform-motion-kit/`. Its content is preserved in `templates/motion-kit/Longform reference legacy.dc.html`.
3. Check that the sample pages load `../../styles.css` and `../../_ds_bundle.js` (already rewritten), and that `templates/motion-kit/ds-base.js` has `const base = '../..';`.
4. Recompile the bundle and manifest so the new template and guideline cards register.

Approved samples included: B, I, P, Q, R, S, T (Lanes v2), U (Bar), V, W (3 chapter rails), X, Y, Z.
