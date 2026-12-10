# Motion vocabulary

The words a request for a motion graphic uses, and what each one produces. They were set over the UpLead episode and are not case-sensitive. A request needs only the spoken line, a layout word and any exceptions; everything else follows the rules in this system.

## Layout

| Word | What it produces |
| --- | --- |
| Fullscreen | The whole 1920×1080 frame, centred: one centred card, or a full-frame composition such as a wall of contact cards or a two-line title. |
| Lower third, bottom third | A horizontal bar, centred left to right, `lower-third-bottom` 90px above the bottom edge (128–168px tall so far). Content runs in a single row. |
| Floating | A compact graphic beside the speaker, `edge-floating` 96px from the edge, vertically centred. On the right unless the request says left. |
| No boxes | No glass card. `white` text and stroke icons sit straight on the footage with `shadow-text`. |
| No dialogue | A reusable template with placeholder text, not timed to a line (Typewriter box). |

## Surface and colour

| Word | What it produces |
| --- | --- |
| White glass | `glass-white` at 54–78% (78% by default), `blur-glass`, the 2px white gradient edge, radius 32–40, `ink` text. |
| Black glass | `glass-black` at 25%, the same blur and edge, `white` text and icons. "Change this to black glass" converts an existing card. |
| Red glass, dark red glass | The bad-state tag or badge on dark surfaces: `red-glass-dark` fill, `red-glass-dark-ink` content, 1.5px `red-glass-dark-border`, `shadow-tag`. |
| Light mode red glass | The same badge on white glass: `red-glass-light-a` → `red-glass-light-b`, `red-hover` content, 1.5px `red-glass-light-border`, `shadow-tag-red`. |
| Rounded corners instead of a pill | A one-line box at `radius-motion-card` 32, not a fully round pill. |

## Named effects

| Word | What it produces |
| --- | --- |
| [colour] fill animator, e.g. red fill animator | Each word starts in that colour as it rises, then fades to `white`: `dur-fill-delay` 0.12s into the rise, over `dur-fill` 0.3s. |
| Haptic, haptic bounce | A short side-to-side buzz on whatever is named, a figure, a badge or a whole row: `shake` 7px, 3 cycles, `dur-shake` 0.42s. |
| Flash a red tint | A soft red rounded highlight behind the named row, in with the haptic and out over `dur-flash-out` 0.7s. |
| Slot rolling, slot tags | Digits or symbols spin like reels and land left to right. |
| Typewriter | Text types on at 20 characters a second. The box is at full size before typing starts and does not move. |
| One by one, a few milliseconds apart | A cascade: items start 70–100ms apart, not together and not with long gaps. "Delay them, show one at a time" asks for something else and gave 0.45s gaps. |
| Crossed out, struck through | A `red-muted` line draws through the label left to right and the label dims to `dim-on-dark`. |

## Bracket notation

Square brackets inside a described layout mean an inline visual at that point in the text.

| Notation | What it produces |
| --- | --- |
| `[logo]` | The reviewed product's app icon, inline, at text height. |
| `[email icon glass box]` | A small glass box holding that stroke icon, inline between words. |
| `[calendar graphic or something]` | An inline illustration of the builder's choosing at that spot. |

Example: `Commit to a [calendar graphic] full year`.

## Samples and choosing

| Word | What happens |
| --- | --- |
| 3 samples, 2 versions, 3 sample layouts | That many distinct versions, side by side in one segment, labelled A, B, C. With no count, one version is built. |
| Let's use this, proceed with this (pinned on one sample) | That version is kept, at full size. |
| Show all side by side | Back to the comparison. |

## Actions

| Word | What happens |
| --- | --- |
| Export, export to jsx | The After Effects `.prospeo-ae.jsx` for the graphic the comment is pinned on. A re-export keeps the id and raises the version. |
| Revert, nevermind | The last named change is undone, nothing else. |
| Remember this term | A named style is saved so it can be asked for by name. Add it to this page. |
| Remove this, move these to the right | Acts on the element under the comment pin at that timestamp. |
| Combine this with … | Two sections become one graphic and one export. |

## Recurring elements

| Term | Meaning |
| --- | --- |
| Logo | The reviewed product's app icon (`Motion/uplead-logo.png` for UpLead). |
| Person icon, user silhouette | A head-and-shoulders silhouette on a section-tint disc, a different tint per person. |
| Credits icon | The `coin` stroke glyph. |
| Check, X | A green check or a red X. On request the X sits on Red glass. |

## A request that works

```
New graphic: "You can't email or call your contacts inside of the platform"
Floating
No boxes
2 versions
```

These four lines are the proven shape: the spoken line in quotes, a layout word, a surface, and a sample count. Add a line only for an exception: a layout idea with brackets, exact numbers or names, or the words an element should land on.
