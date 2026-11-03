# Prospeo Motion Library — build brief for Claude Code

A small macOS app that watches a folder for Prospeo motion exports (`*.prospeo-ae.jsx`), shows them as a browsable library with previews, and imports the one you pick into a running After Effects.

Test file: `Sample P - Forever.prospeo-ae.jsx` (in this folder). Build against it.

---

## 1. Platform & stack
- macOS 13+ (Apple Silicon and Intel).
- Recommended: **Electron + React + TypeScript** (simplest file watching, `child_process` for `osascript`). Tauri is fine if you prefer a smaller app.
- Package as a signed-for-local-use `.app`; start at login (optional, in Settings).

## 2. File format (read-only — never modify export files)
Each export is one ExtendScript file. The first block is a JSON metadata comment:

```
/* @prospeo-ae-meta
{ ...single-line JSON... }
@end-prospeo-ae-meta */
```

Parse the text between `@prospeo-ae-meta` and `@end-prospeo-ae-meta`. Fields:

| field | type | notes |
|---|---|---|
| `format` | number | currently `1`; refuse unknown majors with a clear message |
| `id` | string | stable per graphic, e.g. `sample-p-forever` |
| `version` | number | higher = newer export of the same `id` |
| `name` | string | display name |
| `sample`, `layout` | string | grouping keys |
| `dialogue` | string | the spoken line the graphic covers |
| `duration`, `fps`, `width`, `height` | number | comp specs |
| `fonts` | string[] | PostScript names required |
| `cues` | `{t, label}[]` | word cue times (sec) |
| `created` | ISO string | |
| `poster` | data URL (JPEG) | 640×360 still |
| `frames` | data URL[] | ~8 small JPEG frames for hover-scrub |
| `frameTimes` | number[] | time of each frame (sec) |
| `previewBackground` | hex | background the previews were rendered on |

Files without a valid header: list under "Unrecognised" and still allow "Run as plain script".

## 3. Watching & organising
- Default watch folder: `~/Downloads`. User can add more folders.
- On a new or changed `*.prospeo-ae.jsx`: parse it, then **move** it into a managed library folder `~/Movies/Prospeo Motion/<sample>/<id>/v<version>.prospeo-ae.jsx` (toggle: move vs copy vs leave in place).
- Same `id` → stack versions; newest shown, older ones in a version dropdown.
- Handle partial downloads: ignore `.crdownload`/`.download`, debounce ~500 ms, re-parse once size is stable.
- Persist an index (JSON or SQLite) with: path, meta (minus images), favourite, tags, status (`new` | `imported`), import history.

## 4. UI
**Library (main window)**
- Grid of cards: poster on `previewBackground`, name, layout, duration, `New`/`Imported` badge, version.
- Hover: scrub `frames` by mouse X (or auto-play at ~6 fps).
- Sidebar: All · New · Favourites · by Sample · user tags. Search across name, dialogue, layout.
- Sort: newest, name, sample.

**Detail panel (on select)**
- Large preview with play/scrub of `frames`; cue list (`t` + label).
- Fonts: each required font with ✓ installed / ⚠ missing.
- Actions:
  - **Import as new comp**
  - **Import into active comp** (default) — options: *Start at playhead* (default) or *Start at* `mm:ss:ff`; *Replace previous version if present* (checkbox).
  - Reveal in Finder · Favourite · Tags · Delete (to Trash).
- Toast on result; an **Import log** view keeps each attempt (time, file, mode, ok/error).

**Settings**
- Watch folders, library folder, move/copy/leave.
- After Effects target: auto-detect installed versions in `/Applications/Adobe After Effects */`; pick one.
- Launch at login.

## 5. Importing into After Effects
Use AppleScript via `osascript`. Build a small bootstrap and send it with `DoScript`:

```
tell application "Adobe After Effects 2025"
  DoScript "$.global.PROSPEO_IMPORT = {mode:'active', startTime:null, replace:false, resultPath:'/tmp/prospeo-<uuid>.json'}; $.evalFile(new File('<absolute path to export>'));"
end tell
```

- `mode`: `"new"` builds its own comp and opens it; `"active"` builds it as a precomp and adds it to the comp open in the timeline at `startTime` (seconds) or the playhead when `null`.
- `replace: true` swaps the source of any layer in the active comp tagged with the same `id` (layer comment `prospeo:<id>@v<version>`) instead of adding a new layer.
- Escape single quotes / backslashes in paths.
- After the call, poll `resultPath` (up to ~60 s) and read JSON: `{ ok, id, version, mode, comp, replaced, error }`. Show `error` verbatim. Delete the temp file after reading.
- If After Effects isn't running: offer "Open After Effects" and retry once it's up (detect with `pgrep -f "After Effects"` or `System Events`).
- Mark the item `imported` on `ok: true`.

**First-run checklist screen** (show until both pass):
1. macOS Automation permission for the app to control After Effects (System Settings → Privacy & Security → Automation). Trigger the prompt with a harmless `DoScript "1"`.
2. After Effects → Settings → Scripting & Expressions → **Allow Scripts to Write Files and Access Network** (needed for `resultPath`). Detect by importing a no-op test that writes a result; if no result arrives, show instructions.

## 6. Font check
Scan `~/Library/Fonts`, `/Library/Fonts`, `/System/Library/Fonts` (and Adobe Fonts activated folders if present) and read PostScript names (e.g. with `fontkit`). Compare to `meta.fonts`.

## 7. Acceptance tests
1. Drop `Sample P - Forever.prospeo-ae.jsx` into `~/Downloads` → appears in Library within 2 s with poster and hover frames; file moved into the library folder.
2. Drop a copy with `version` bumped → stacks under the same card, newest shown.
3. With a comp open in After Effects: **Import into active comp** → a precomp layer named "Sample P – Forever" lands at the playhead; toast shows success; log entry recorded.
4. Import again with *Replace* checked → no new layer; existing layer's source swapped; result `replaced: 1`.
5. No comp open → import returns the error "No active comp…" and the app shows it.
6. Rename a required font away → detail panel shows ⚠ for `GeneralSans-Medium`.
7. Partial download (`.crdownload`) is ignored until complete.

## 8. Out of scope (v1)
Editing exports, rendering video, Windows support, cloud sync.
