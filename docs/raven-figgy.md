# Raven Figgy

A vector and UI design tool in a single HTML file — an infinite canvas with frames, components, auto layout, boolean operations, and clickable prototypes, all running in your browser.

→ Open the app: [`../raven-figgy.html`](../raven-figgy.html)

---

## Usage

Open `raven-figgy.html`. It launches with a small demo (two linked phone screens) so you can explore immediately. Pick a tool from the top toolbar, draw on the canvas, and edit properties in the right‑hand panel. Use the left panel for pages and the layer tree. **Save a `.figgy` file to keep your work** — closing the tab discards unsaved state.

Common workflow:

- Draw frames (screens) and shapes; add text and images.
- Arrange with move/resize/rotate, snapping, alignment, and auto layout.
- Organise in the layers tree; group, create components, reuse instances.
- Link frames with click → navigate interactions.
- Press **Present** to click through your flows, or export a self‑contained prototype.
- Save/open the native `.figgy` format; export the whole page as SVG or PNG, or export **any selected frame or layer** to **PNG / JPG / SVG / PDF** at 1–4× from the Export section of the design panel.

## Features

**Canvas & tools**
- Infinite, pannable, zoomable canvas with fit‑to‑content.
- Tools: frame, rectangle, ellipse, line, polygon, star, pen, text, image, plus move and hand.
- Select, multi‑select, and marquee; move, resize, and rotate with snapping and smart guides.
- Drag a layer into a frame to re‑parent it automatically.

**Layers & structure**
- Layer tree with reorder, show/hide, lock, rename, and group/ungroup.
- Multiple pages.

**Styling (design panel & developer handoff)**
- Position, size, rotation, and corner radius.
- **Fills (solid, linear gradient, and radial gradient)** with gradient stop and angle/radius editors, **Eyedropper (`I`)** sampling (uses the native `EyeDropper` API where supported, with color‑picker fallback), strokes, and opacity.
- **Document Color & Text Style Tokens**: define reusable document‑level colour and typography tokens in the Design panel (when no layer is selected or via `+ Token` / `+ Style` on a layer); editing a token updates every linked layer across all pages live, and **Copy CSS Variables (`:root`)** exports ready‑to‑paste CSS custom properties.
- **Alt‑Hover Redline Measurements**: hold `Alt` (`Option`) with a layer selected while hovering another layer (or inside a parent frame) to inspect exact pixel distances and alignment guides on the canvas.
- Effects: drop shadow, inner shadow, and layer blur.
- Full text properties (family, size, weight, line height, letter spacing, alignment, colour).
- **One‑click Copy CSS & Copy SVG**: inspect and copy production CSS (including CSS custom property `var(--color-...)` references for token‑linked layers, Flexbox rules for Auto Layout frames, linear and radial gradients, borders, border‑radius, shadows, blur, opacity, and transforms) or clean standalone SVG markup for any selected layer.

**Vectors, layout & composition**
- **Editable Vector SVG Import**: open or drag‑and‑drop `.svg` files onto the stage to convert `<rect>`, `<circle>`, `<ellipse>`, `<line>`, `<polygon>`, `<polyline>`, `<path>`, `<text>`, `<image>`, `<g>` groups, 2D affine transforms, `<linearGradient>`, `<radialGradient>`, and `<style>` rules into real, individually editable Figgy layers.
- **Clipping Masks (`Use as mask` / `⌃⌘M` / `Ctrl+Alt+M`)**: mask sibling or grouped photos and vector layers inside circles, rounded rectangles, stars, polygons, or custom Bézier paths across the live stage and SVG/PNG/JPG/PDF export.
- **Cubic Bézier Pen tool (`P`) & Direct Vector Edit mode**: click for corner anchors or click‑drag for smooth cubic tangent handles with a live rubber‑band curve preview; double‑click any `path` layer to drag anchors and Bézier handles directly (`Alt+click` toggles smooth/corner, `Delete` removes an anchor).
- **Auto layout** — see below.
- Alignment, distribution, and "tidy up" grid arrangement.
- Constraints (pin/scale on frame resize) for layers in non‑auto‑layout frames.
- **Live Components & Instance Overrides**: editing a main component propagates live to all of its instances across pages, while each instance supports per‑instance text and fill overrides (double‑click an instance's text on canvas or edit in the Design panel, with *Reset overrides*, *Go to main component*, and *Detach instance*).
- **Curved Boolean operations**: union, subtract, intersect, exclude (and flatten) across shapes and curved/arc SVG paths (`M, L, H, V, C, S, Q, T, A, Z`).

**Prototyping**
- Click → navigate interactions between frames, with instant or dissolve transitions.
- Present mode to click through flows in‑app.
- Export a **self‑contained interactive prototype** as a standalone `.html` file.

**Files & general**
- **Save‑in‑place** for the native **`.figgy`** format (JSON; round‑trips perfectly — **⌘/Ctrl+S** writes directly back to an opened/saved `.figgy` file via the File System Access API, **⇧⌘/Ctrl+S** *Save As*, with download fallback) plus stage drag‑and‑drop (`.figgy`, `.svg`, `.fig`, images) and an unsaved‑changes tab‑close guard.
- Export: whole page (SVG/PNG) and per‑selection — select any frame, layer, or multiple layers and export as PNG, JPG, SVG, or PDF at 1×–4× scale, or **Copy CSS / Copy SVG** directly to the clipboard.
- Undo / redo, copy / paste / duplicate, and a full set of keyboard shortcuts.
- Light and dark themes.

### Auto layout

Auto layout behaves like the equivalent feature in mainstream design tools:

- **Direction** — horizontal or vertical, and it nests (an auto‑layout frame inside another lays out its own children too).
- **Alignment** — a 3×3 grid controls packing along the flow (start / centre / end) and alignment across it; the grid re‑maps correctly when you flip direction.
- **Space between** — distribute items edge‑to‑edge (toggle it, or type `auto` in the gap field).
- **Padding** — independent vertical and horizontal values.
- **Frame sizing** — each axis can be Fixed or **Hug contents** (the frame shrink‑wraps its children).
- **Child resizing** — a layer inside an auto‑layout frame can be Fixed or **Fill container** per axis (fill along the flow shares leftover space; fill across stretches to the frame).
- **Drag to reorder** — drag a child within its frame and the others part to show an insertion line; drag it fully out to drop it back on the canvas.
- **Smart add** — adding auto layout (button or **⇧A**) infers direction, gap, and padding from how the children are already arranged.

### Keyboard shortcuts (selection)

| Action | Shortcut |
|---|---|
| Tools | `V` move · `F` frame · `R` rectangle · `O` ellipse · `L` line · `P` pen · `T` text · `I` eyedropper · `H` hand |
| Toggle auto layout | `⇧A` |
| Use as mask | `⌃⌘M` / `Ctrl+Alt+M` |
| Measure distances | Hold `Alt` (`Option`) + hover |
| Group / ungroup | `⌘/Ctrl+G` · `⌘/Ctrl+⇧G` |
| Duplicate | `⌘/Ctrl+D` |
| Undo / redo | `⌘/Ctrl+Z` · `⌘/Ctrl+⇧Z` |
| Open / Save / Save As | `⌘/Ctrl+O` · `⌘/Ctrl+S` · `⇧⌘/Ctrl+S` |
| Present | toolbar **Present** button |

## Limitations

- **`.fig` (Figma) binary import/export is not supported.** The `.fig` format is a proprietary, undocumented binary container that cannot be decoded or written reliably in a browser. Opening a `.fig` extracts and shows any embedded preview image and explains the situation. **SVG is the lossless vector bridge** to and from Figma: export SVG from Figma and open/drop it here as editable vector layers, or export/copy SVG here and paste it straight into Figma. The native **`.figgy`** (JSON) format round‑trips perfectly.
- **Complex SVG features** such as SVG `<filter>` effects, external `<mask>`/`<clipPath>` hierarchies, SMIL animations, and `<foreignObject>` are simplified or skipped during editable vector import (if an SVG contains no vector primitives it can execute, it falls back cleanly to an image layer).
- **Boolean operations** tessellate curves into high‑density polygons before clipping, so the resulting combined path uses fine linear segments rather than refitted Bézier curves.
- Scaling a multi‑selection that contains rotated children is approximate.
- Prototype transitions are limited to instant and dissolve.
- No real‑time collaboration and no `localStorage`/`IndexedDB` persistence (save a `.figgy` to keep work).

## Technology

- Rendering with **SVG** (the same path used for on‑screen display and for export, so what you see is what you export).
- **polygon‑clipping 0.15.7** — powers the boolean operations.
- **JSZip 3.10.1** — unpacks the `.fig` archive to recover an embedded preview.
- PNG/JPG export rasterises the SVG via an offscreen Canvas at the chosen scale (JPG on a white background at 0.92 quality). PDF export embeds the rendered image in a PDF page sized to the selection (via pdf‑lib, loaded on demand from the CDN the first time you use it); it is a raster PDF, not editable vector — use SVG for vectors.
- Exported prototypes are a single self‑contained HTML file with inline screens, transparent navigation hotspots, and a small embedded script.
- Web fonts (Google Fonts): Inter, Roboto, Open Sans, Lato, Montserrat, and Poppins — 12 fonts total in the text panel alongside the classic system fonts.

## Security & privacy

- Fully client‑side. Files you open are read locally and never uploaded; SVG/PNG/JPG/PDF/`.figgy`/prototype exports are generated in the browser and downloaded directly.
- No backend, accounts, cookies, telemetry, or analytics.
- The only network activity is loading the two libraries (and the fonts) from public CDNs on first open, plus `pdf‑lib` on demand the first time you export a PDF. Opening a `.fig` does **not** make any network request — it unzips the local file. To run offline, vendor the libraries and fonts locally and update the `<script>`/`<link>` tags (and the `ensurePdfLib` URL).
- No `localStorage` is used.
- Imported SVG is rendered in your browser tab; only open content you trust.

## File support

| | Formats |
|---|---|
| **Open** | `.figgy` (native, full round‑trip), `.svg` (editable vector layers), `.fig` (embedded preview only) |
| **Export** | `.figgy`, `.svg` / Copy SVG, Copy CSS, `.png`, `.jpg` (selection), `.pdf` (selection), interactive prototype `.html` |

## License & usage clause

Original code: **GPL-3.0** (see the repository [`LICENSE`](../LICENSE)). polygon‑clipping and pdf‑lib are MIT, and JSZip is dual MIT/GPL‑3.0 (see the README license table). Provided **as is, without warranty**; save `.figgy` files regularly and keep backups. Not affiliated with, endorsed by, or connected to Figma Inc.; "Figma" and "FigJam" are trademarks of Figma Inc., used here only descriptively to indicate interoperability intent and scope.
