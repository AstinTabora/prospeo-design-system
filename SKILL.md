---
name: prospeo-design
description: Use this skill to generate well-branded interfaces and assets for Prospeo, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, UI kit components, and the motion-graphics kit (approved samples + After Effects export pipeline).
user-invocable: true
---

Read the readme.md file within this skill, and explore the other available files.
If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

For YouTube motion graphics, start from `templates/motion-kit/`:
- Read `Motion Kit.dc.html` (the rules) and pick the closest approved sample to duplicate.
- Copy `motion-kit.jsx`, `animations-v3.jsx`, `tweaks-panel.jsx`, `support.js` and `assets/` alongside it.
- Follow the house curve `cubic-bezier(0.6, 0, 0, 1)` and use white or black glass. Red glass is the tag or badge for a bad state, and "no boxes" sets white text and icons straight on the footage (see `readme.md`).
- Use 2D stroke icons that draw on.
- Keep lower thirds centred, and put floating graphics beside the speaker.
- Previews use the Footage backdrop.

Read `motion-vocabulary.md` for the words a motion request uses (layout, surface, named effects, bracket notation) and what each one produces.

For a graphic built in a Claude Motion artifact instead of the React kit, start from `templates/motion-artifact/`: its `README.md` lists the approved UpLead episode graphics, their scene sources and their After Effects builds.

When the user asks to "export to jsx", follow `after-effects/EXPORT.md`. Use the runtime in `after-effects/lib/` and the assembler in `after-effects/tools/assemble.js`. Preview frames use the Transparent backdrop.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.
