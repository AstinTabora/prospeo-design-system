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
- **Type:** **Inter** for all product UI, at weights **400 and 500 only**. The scale is compact: body 14, table cells 13, captions 12, micro 11, page titles 20–22. Tracking gets slightly negative as size grows. Use tabular figures for data. **General Sans** is the display face for motion only: labels and titles at 500 with −2% tracking, big stats at 400.
- **Spacing:** 4px grid with 2/6/10 half-steps. App layout: sidebar 248px (60 collapsed), header 56, toolbar 48, table rows 44, controls 24/28/32/36.
- **Radii:** 4 for micro elements and tags, **6 for every control**, **8 for cards and panels**, 10 for dialogs, 12 for menus, pill for avatars, dots and badges. Motion cards are rounder: 32–40, with pills at 0.3× height.
- **Borders over shadows (app):** crisp 1px cool-grey hairlines do the structural work. Shadows are light and layered, reserved for menus, dialogs and overlays.
- **Cards (app):** white, 1px `#EAEBEC` border, 8px radius, no shadow.
- **Glass (motion):** two tones, named exactly:
  - **White glass:** white fill at 54–78% (exposed as a Tweaks slider) with a 24px backdrop blur and dark text.
  - **Black glass:** black fill at 25% with a 24px backdrop blur, white text and white icons.
  - Both get a thin **2px white gradient edge** that shines top-left → bottom-right and follows the corner radius, plus a `0 24 64` shadow at 22% black.
  - Blur is used only in motion, never in the app.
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
  - **Never:** rubber-stamp labels, breathing or bobbing idle loops, or a slow overall zoom.
- **Layout (video):** one graphic at a time.
  - **Floating:** graphics sit beside the speaker, 96px from the left or right edge.
  - **Lower thirds:** always **horizontally centred**, 90px off the bottom.
  - **Fullscreen:** cards are centred.
  - **Variety:** don't repeat the same card look on consecutive cues.
- **Scrollbars:** hidden at rest; the thumb fades in on container hover.

## ICONOGRAPHY
- **Product icons:** Prospeo's own line set, `window.Icons` in `assets/icons/prospeo-icons.js`. Glyphs use `currentColor` stroke at an optical 1.33px, round caps and joins, on 16- or 24-unit grids. Sidebar nav icons have filled twins for the active state.
- The app optionally prefers **HugeIcons (stroke-rounded)** for empty-state glyphs if `window.HugeiconsReact` is present.
- **Motion icons:** **2D stroke icons that draw on.** Use `StrokeIcon` (30 glyphs, 24-grid) from `templates/motion-kit/motion-kit.jsx` with a 1.1–1.6 stroke, the same colour as the adjacent text, and a 0.35 sub-path lag. Grey resting icons darken as their row reveals. No 3D coins, textured tiles or icons overlaid on coins. Competitor and partner logos (Seamless AI) stay 2D with a simple pop; unknown competitors are pastel tiles with a large question mark.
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
