# Prospeo Design System

Prospeo is a B2B sales-intelligence platform: find and enrich verified contact data (emails, mobiles, companies), then engage (sequences, inbox, calls, tasks), close deals (meetings, deals) and connect it to the rest of the stack (Chrome extension, integrations, API & MCP). The product is a dense, data-first web app; the brand also ships long-form YouTube review content with its own motion graphics.

## Sources
- **Upload:** `uploads/Prospeo Longform Motion Kit v4 (standalone).html`. This is a self-contained bundle ("Brand kit · Draft v0.4 · Oct 2026"). It contained the long-form motion kit, the token stylesheets (recovered verbatim into `tokens/`), a compiled earlier build of this design system (decompiled into `components/` and `ui_kits/app`), webfonts and the two logo SVGs.
- **Motion kit v1.0 (Oct 2026)** came from the "Motion graphic UI animations" project. It holds the approved samples, the motion primitives, the motion rules and the After Effects export pipeline. → `templates/motion-kit/`, `after-effects/`, `guidelines/motion-*.html`.

## Surfaces
1. **Prospeo web app.** Sidebar, top header, contacts table, filters, dialogs. Built from the component library. → `ui_kits/app/`
2. **Motion kit.** 1920×1080 on-screen graphics for YouTube edits on transparent backgrounds: floating graphics, centred lower thirds, fullscreen cards and segment title cards. Each approved sample has a timeline-editable template and an After Effects export. → `templates/motion-kit/Motion Kit.dc.html`

---

## CONTENT FUNDAMENTALS
- **Sentence case everywhere**, including buttons, tabs, eyebrows and section labels: "Add to list", "Needs review", "Data enrichment", "Upgrade your plan". Title Case only for proper nouns. Single-word verdicts in motion may be capitalised (BUY / SKIP).
- **Voice:** plain, confident and short. The UI addresses the user as **you**. There is no "we" in UI copy. Greetings use the first name: "Welcome back, Alex".
- **Empty states:** what this place is, then how to start, then one CTA verb.
- **Numbers carry the story.** Use thousands separators, en-dash ranges and the `·` middot as a separator. Motion prices have no "+" prefix ("$5,000", not "+$5,000").
- **Toasts:** a past-tense title plus a fact. **Announcements** start with "New —".
- **Motion copy:** max 8 words per line. Short noun phrases. Red only for the punchline number. The editor adds titles, so graphics carry no title bars.
- **Emoji:** none. Unicode is limited to `⌘`, `✦`, `→`, `×`, `—`, `~`.

## VISUAL FOUNDATIONS
- **Colour:** neutral-first. A **cool grey ramp** (`--gray-100…1000`, with a slight blue cast) handles all text, borders and icons. **Brand red `#FF0000`** appears on the logo, the single primary CTA, active tabs, focus rings and, in motion, the punchline number; `#D80125` is its hover. Status uses soft-bg/strong-text pairs (`--status-*`). Badges use 10 hue families. Each product area has a section accent (Find blue, Engage orange, Close green, Connect purple). Red is never a section colour. In motion, positive states (subscribed, good fit, verified) are green, never red.
  - **Red glass** is the named style for a bad-state tag or badge (the X on a missing feature, a cost tag, a lock). It is a solid tag, not a blurred card.
  - **Red glass (dark)**, on black glass or straight on footage: fill `#3D1517`, content `#FFB3B5`, 1.5px border `rgba(255,0,0,.35)`, shadow `0 1px 2px rgba(15,15,16,.08), 0 8px 20px rgba(0,0,0,.22)`.
  - **Red glass (light)**, on white glass: gradient `#FFF1F1` to `#FFDFE1`, content `#D80125`, 1.5px border `rgba(216,1,37,.28)`, shadow `0 1px 2px rgba(15,15,16,.06), 0 8px 20px rgba(216,1,37,.18)`.
  - **Red on black glass:** a figure or label that turns bad uses soft red `#FF6B6E` where pure red reads too harsh; strike lines and small X badges use muted red `#C2474B`; a struck-out label dims from white to `#86888B`; positive marks are `#5FD48C`. Pure red on black glass is still approved in Tool sprawl.
  - **Captions on black glass:** `#E1E2E3`, or `#C9CDD0` as used throughout the UpLead episode.
  - **Person avatars:** a silhouette on a section-tint disc, silhouette colours `#98C3F6` (blue), `#8FD6AC` (green), `#D3A9EC` (purple), `#F6C47E` (orange), `#E3CF4F` (yellow).
  - **Red tint flash fills:** `rgba(255,70,70,.16)` on black glass, `rgba(216,1,37,.14)` on white glass.
- **Type:** **Inter** for all product UI, at weights **400 and 500 only**. The scale is compact: body 14, table cells 13, captions 12, micro 11, page titles 20–22. Tracking gets slightly negative as size grows. Use tabular figures for data. **General Sans** is the display face for motion only: labels and titles at 500 with −2% tracking, big stats at 400. After Effects has only General Sans Regular, Medium and Semibold installed, so the UpLead episode sets stats in Regular (400). Semibold is for spaced-caps labels only.
- **Spacing:** 4px grid with 2/6/10 half-steps. App layout: sidebar 248px (60 collapsed), header 56, toolbar 48, table rows 44, controls 24/28/32/36.
- **Radii:** 4 for micro elements and tags, **6 for every control**, **8 for cards and panels**, 10 for dialogs, 12 for menus, pill for avatars, dots and badges. Motion cards are rounder: 32–40, with pills at 0.3× height.
- **Borders over shadows (app):** crisp 1px cool-grey hairlines do the structural work. Shadows are light and layered, reserved for menus, dialogs and overlays.
- **Cards (app):** white, 1px `#EAEBEC` border, 8px radius, no shadow.
- **Glass (motion):** two tones, named exactly:
  - **White glass:** white fill at 54–78% (exposed as a Tweaks slider) with a 24px backdrop blur and dark text.
  - **Black glass:** black fill at 25% with a 24px backdrop blur, white text and white icons.
  - Both get a thin **2px white gradient edge** that shines top-left → bottom-right and follows the corner radius, plus a `0 24 64` shadow at 22% black.
  - Blur is used only in motion, never in the app.
- **No box (motion):** white text and stroke icons may sit straight on footage with a text shadow of `0 2px 14px rgba(0,0,0,.35)`, wider on very large type.
- **States (app):** hover is one step darker on fill or border. Focus is a 3px soft ring. Icons are stroke at rest and filled when active.
- **Backgrounds:** flat surfaces in the app. Motion graphics render on **transparent**. Design previews sit on the **speaker footage** backdrop (`templates/motion-kit/assets/footage-backdrop.png`). Fullscreen graphics have no dot-grid plates.
- **Motion (video):** see `guidelines/motion-*.html` and `templates/motion-kit/Motion Kit.dc.html`.
  - **Easing:** every move uses the house curve **`cubic-bezier(0.6, 0, 0, 1)`** (`EASE_SHARP`). No springs or bounces.
  - **Enter and exit:** a card enters by rising 24px with a fade over 0.4s and exits with a 0.25s fade plus an 8px drop. Inner elements rise further and slower (56px, 0.65s).
  - **Cascade:** elements reveal top → bottom with overlapping starts.
  - **Growing boxes:** a box sizes to its content and grows in one continuous animation as items appear. Never show grey placeholder rows.
  - **Price hits:** a subtle shake (7px, 3 cycles, 0.42s, decaying) plus a red tint on the figure and its row, which fades back to ink.
  - **Counters:** count-up numbers use fixed-width digit slots.
  - **Text:** typing reveals pause between phrases. Word reveals snap with no opacity easing.
  - **Word cascade:** each word rises 40px with a fade, 70ms after the one before. Rows and items cascade 80 to 100ms apart. Approved alongside the snap reveal.
  - **Typewriter:** a constant 20 characters a second, no cursor; the box holds its full size from the first frame. Approved alongside phrase-pause typing, and the one exception to growing boxes.
  - **Fill animator:** each word starts in a named colour, usually red, and fades to white over 0.3s, starting 0.12s after its rise begins. In After Effects, a Fill Color text animator.
  - **Haptic:** the price-hit shake (7px, 3 cycles, 0.42s) on anything that turns bad, starting about 0.3s after it lands.
  - **Red tint flash:** with the haptic, a 20px-radius highlight comes in over 0.15s, holds 0.15s and fades over 0.7s.
  - **Strike-out:** on black glass, a muted red line draws left to right through a label while the label dims.
  - **Logos and badges** in new graphics enter with position and opacity only, no scale. The pop remains in older approved samples.
  - **No empty waits:** if there is a visible pause before the next element, start it earlier.
  - **Never:** rubber-stamp labels, breathing or bobbing idle loops, or a slow overall zoom.
- **Layout (video):** one graphic at a time.
  - **Floating:** graphics sit beside the speaker, 96px from the left or right edge. Every floating graphic in the UpLead episode sits on the right.
  - **Lower thirds:** always **horizontally centred**, 90px off the bottom.
  - **Fullscreen:** cards are centred.
  - **Variety:** don't repeat the same card look on consecutive cues.
  - **Widths:** a group of same-level boxes shares one width.
- **Scrollbars:** hidden at rest; the thumb fades in on container hover.

## ICONOGRAPHY
- **Product icons:** Prospeo's own line set, `window.Icons` in `assets/icons/prospeo-icons.js`. Glyphs use `currentColor` stroke at an optical 1.33px, round caps and joins, on 16- or 24-unit grids. Sidebar nav icons have filled twins for the active state.
- The app optionally prefers **HugeIcons (stroke-rounded)** for empty-state glyphs if `window.HugeiconsReact` is present.
- **Motion icons:** **2D stroke icons that draw on.** Use `StrokeIcon` (40 glyphs, 24-grid) from `templates/motion-kit/motion-kit.jsx` with a 1.1–1.6 stroke, the same colour as the adjacent text, and a 0.35 sub-path lag. New with the UpLead episode: `download receipt close filter list plus lock undo sequence`. Grey resting icons darken as their row reveals. No 3D coins, textured tiles or icons overlaid on coins. Competitor and partner logos (Seamless AI, UpLead) stay 2D with a simple entrance; unknown competitors are pastel tiles with a large question mark.
- **Icons sit bare:** no circle or tile behind a stroke icon, except a person avatar or a status badge such as the Red glass X or a plus join.
- No icon font, no PNG icons, no emoji.
- **Logos:** `assets/logo/prospeo-wordmark.svg` and `assets/logo/prospeo-mark.svg`. Minimum sizes: wordmark 40px tall at 1080p, tile 96px. Never recolour, outline or rotate the mark.

---

## Index
- `styles.css`: entry point → `tokens/fonts.css`, `figma-variables.css`, `colors.css`, `typography.css`, `spacing.css`, `radius.css`, `elevation.css`, `scrollbars.css`
- `assets/fonts/`: Inter (variable) and General Sans (300–700). `assets/logo/`: wordmark and mark.
- `guidelines/`: foundation specimen cards (Colors, Type, Spacing, Brand) plus **Motion**: `motion-easing`, `motion-glass`, `motion-stroke-icons`, `motion-layout-zones`.
- `components/`: React primitives (one `.jsx` + `.d.ts` + `.prompt.md` per file).
- `ui_kits/app/`: Prospeo app recreation.
- `templates/motion-kit/`:
  - `Motion Kit.dc.html` is the hub: rules, an approved-sample gallery and AE notes.
  - `motion-kit.jsx` holds the primitives: `EASE_SHARP`, `MOTION.enter/rise/pop/ease`, `GlassCard` (tone="dark" for black glass), `StrokeIcon`, `LabelSwap`, `Skel`, `Frame`/`Backdrop`/`FootageBackdrop`, `makeSampleApp` (Tweaks: backdrop, layout, glass opacity) and the PNG-sequence export.
  - `animations-v3.jsx` and `tweaks-panel.jsx` provide the timeline engine and the Tweaks panel.
  - `Sample B, I, P–Z *.dc.html` + `sample-*.jsx` are the approved samples.
  - `Longform reference legacy.dc.html` is the original v0.4 kit (soft cards, textured tiles, plates, cue map), kept as reference with its superseded rules flagged.
- `templates/motion-artifact/`: scene sources for the UpLead episode graphics built in a Claude Motion artifact (`README.md`, `scenes.json`, `base.css`, `shared.js`, `score.js`, `scene-*.js`). Their After Effects builds are in `after-effects/src/`.
- `motion-vocabulary.md`: the words a motion request uses and what each one produces.
- `after-effects/`:
  - `lib/prospeo-ae-runtime.jsx` is the shared runtime, and `src/*.build.jsx` holds the per-sample builds.
  - `tools/assemble.js` and `EXPORT.md` hold the export recipe and gotchas.
  - `CLAUDE-CODE-BRIEF.md` is the watcher-app brief.
- `SKILL.md`: Agent Skill entry. `thumbnail.html`: homepage tile.

## Components
- **data-display/:** Avatar, AvatarGroup, RevealCell, StageTag, StagePicker, StatusDot, Tabs, Tag, VariableChip
- **feedback/:** Alert, BannerButton, Badge, Toast
- **forms/:** Button, IconButton, Input, Select, SearchInput, Checkbox, Radio, Switch, Calendar, FileUpload, FileTile, FileItem, FilterBar, FilterPill, FilterMenu, FilterChip, FilterDropdown, VariantSelector
- **navigation/:** Breadcrumb, Dropdown, DropdownItem, DropdownLabel, DropdownSeparator, DropdownSearch, Pagination
- **overlay/:** Dialog

## Notes and caveats
- `ui_kits/app/app.css` was rebuilt from the tokens, so the shell spacing may differ slightly from the original.
- `tokens/figma-variables.css` is the raw Figma export, including legacy names and a `[data-mode="ligh-mode"]` typo. Prefer `colors.css`.
- Motion primitives are template-level `.jsx` (loaded via `<x-import from="./motion-kit.jsx">`), not compiled DS components.
