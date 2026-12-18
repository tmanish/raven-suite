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

- Slide thumbnail rail with drag reordering, duplicate/delete, and five built‑in layouts.
- **6 one‑click cohesive Deck Themes** (*Raven Studio, Obsidian, Editorial Paper, Nordic Slate, Emerald Pitch, Midnight Indigo*) that restyle slide backgrounds, section headers, typography, accent shapes, and tables across the deck while maintaining contrast.
- **Stage multi‑select, smart snap guides, rotation, and Align / Distribute**: `Shift+click` or drag a marquee rectangle to select multiple elements; move, duplicate (`⌘/Ctrl+D`), copy/paste, or delete together; align to slide edges/centres or distribute evenly; drag the top rotation handle (`Shift` snaps to 15°) with rotation preserved across `.pptx` import/export and PDF export.
- **Editable slide tables**: insert via the grid picker, double‑click cells to edit (`Tab` / `Shift+Tab` moves between cells), add/remove rows and columns, style cell fills and text colours, and round‑trip tables through `.pptx` import (`<a:tbl>`), `.pptx` export (`PptxGenJS`), Present mode, and 2× PDF export.
- Text boxes (13 system and Google Fonts, bold/italic/underline, lists, colours, alignment), shapes, images, slide backgrounds, and z‑order (bring forward / send backward).
- **Full‑screen Present mode (`F5`) & synchronized pop‑out Presenter View (`⇧F5` / Presenter button)**: companion window displays the current slide, up‑next slide preview, resizable speaker notes, elapsed presentation timer (pause/reset) + wall clock, and bidirectional slide controls.
- **Save‑in‑place** (**⌘/Ctrl+S** writes directly back to an opened/saved `.pptx` on supporting browsers; **⇧⌘/Ctrl+S** *Save As*, with download fallback) plus an unsaved‑changes tab‑close guard.
- Crisp 2× canvas‑rendered PDF export, undo / redo, and light and dark themes.

## Limitations

- **`.pptx` import covers common content** — text, basic shapes, rotated elements, editable tables (`<a:tbl>`), images, backgrounds, and speaker notes. Animations, slide transitions, embedded audio/video, SmartArt, charts, and complex master‑slide inheritance are not supported.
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
