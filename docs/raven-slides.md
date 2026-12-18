# Raven Slides

A presentation editor in a single HTML file — build slide decks, present full‑screen, and import/export real PowerPoint files, all in your browser.

→ Open the app: [`../raven-slides.html`](../raven-slides.html)

---

## Usage

Open `raven-slides.html`, add slides from the thumbnail rail, and build each slide with text boxes, shapes, and images. Press **F5** (or the present control) to run the deck full‑screen. Import an existing `.pptx` with the open control and export your deck as `.pptx`. **Export to keep your work.**

Common workflow:

- Add slides and pick a layout.
- Add text boxes (with formatting), shapes, and images; set backgrounds; adjust stacking order.
- Add speaker notes per slide.
- Reorder slides in the thumbnail rail.
- Present full‑screen with F5.
- Import or export `.pptx`, or export slides as `.pdf`.

## Features

- Slide thumbnail rail with drag reordering, duplicate/delete, **Skip slide** toggle (dims skipped slides on the rail, skips them in Present/PDF, and round‑trips OOXML `show="0"`), five built‑in layouts, and an **Aspect Ratio switcher** (`16:9`, `16:10`, `4:3`).
- **6 one‑click cohesive Deck Themes** (*Raven Studio, Obsidian, Editorial Paper, Nordic Slate, Emerald Pitch, Midnight Indigo*) plus a **Master Slide & Footer** dialog for persistent deck‑wide footer text, date/event labels, automatic slide numbers, optional title‑slide skip, and a corner brand logo across stage, thumbnails, Present mode, `.pptx`, and PDF export.
- **Element Grouping (`⌘/Ctrl+G` / `⇧⌘/Ctrl+G`), multi‑select, smart snap guides, rotation, and Align / Distribute**: group multiple elements to move, duplicate, copy/paste, and proportionally scale their positions, dimensions, and font sizes together (double‑click to drill in and edit text or table cells inside a group); align to slide edges/centres or distribute evenly; drag the top rotation handle (`Shift` snaps to 15°).
- **Slide Transitions**: choose `None`, `Fade`, `Push left`, `Slide up`, or `Zoom in` with `Fast` / `Normal` / `Slow` speed per slide or across the whole deck, animated smoothly in Present mode and round‑tripped via OOXML `<p:transition>` in `.pptx` files.
- **Editable slide tables & diagram shapes**: insert tables via the grid picker (`Tab` / `Shift+Tab` moves between cells, add/remove rows and columns, style fills and text colours, full `.pptx` `<a:tbl>` import/export), place rectangles, ellipses, lines, **block arrows, decision diamonds, and speech callouts**, and paste or drag‑and‑drop images, raw `<svg>` graphics, or `.pptx` decks straight onto the stage.
- **Full‑screen Present mode (`F5`) & synchronized pop‑out Presenter View (`⇧F5` / Presenter button)**: companion window displays the current slide, up‑next slide preview, resizable speaker notes, elapsed presentation timer (pause/reset) + wall clock, and bidirectional slide controls.
- **Save‑in‑place** (**⌘/Ctrl+S** writes directly back to an opened/saved `.pptx` on supporting browsers; **⇧⌘/Ctrl+S** *Save As*, with download fallback) plus an unsaved‑changes tab‑close guard.
- Crisp 2× canvas‑rendered PDF export, undo / redo, and light and dark themes.

## Limitations

- **`.pptx` import covers common content**: text, shapes (including arrows, diamonds, and callouts), rotated elements, editable tables (`<a:tbl>`), images, backgrounds, speaker notes, skipped slides (`show="0"`), and basic slide transitions (`<p:transition>`). Object build animations, embedded audio/video, SmartArt, charts, and complex external master‑slide inheritance are not supported.
- **Export fidelity is bounded by PptxGenJS.** Very elaborate custom gradients or master‑slide effects may render differently in PowerPoint.
- **Presenter View uses a browser pop‑up window**; allow pop‑ups for the site if your browser blocks the companion window on first click.
- **PDF export is rasterized.** Each slide becomes a high‑resolution 2× image on a PDF page, not selectable text. All 13 fonts and tables render identically to the stage.
- No real‑time collaboration and no `localStorage`/`IndexedDB` persistence (save or export to keep work).

## Technology

- **PptxGenJS 3.12.0** — generates `.pptx` files for export.
- **JSZip 3.10.1** — unpacks the Office Open XML (`.pptx`) container on import.
- **pdf‑lib 1.17.1** *(loaded on demand)* — packages 2× rendered slides into a PDF.
- Web fonts (Google Fonts): Inter, Roboto, Open Sans, Lato, Montserrat, and Poppins, alongside classic system fonts.

## Security & privacy

- Fully client‑side. Decks you open are read locally and never uploaded; exports are produced in the browser and downloaded directly.
- No backend, accounts, cookies, telemetry, or analytics.
- The only network activity is loading the libraries and Google Fonts from public CDNs on first open (plus `pdf‑lib` on demand when exporting PDF). To run offline, vendor them locally and update the `<script>`/`<link>` tags (and the `ensurePdfLib` URL).
- No `localStorage` is used.

## File support

| | Formats |
|---|---|
| **Open** | `.pptx` |
| **Export** | `.pptx`, `.pdf` |

## License & usage clause

Original code: **GPL-3.0** (see the repository [`LICENSE`](../LICENSE)). PptxGenJS and pdf‑lib are MIT, and JSZip is dual MIT/GPL‑3.0 (see the README license table). Provided **as is, without warranty**; verify imported and exported decks and keep backups. Not affiliated with or endorsed by Microsoft; "PowerPoint" is a trademark of Microsoft Corporation, used here only to describe compatibility.
