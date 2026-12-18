# Raven PDF

A PDF studio in a single HTML file — view, reorganise, annotate, and export PDFs entirely in your browser.

→ Open the app: [`../raven-pdf.html`](../raven-pdf.html)

---

## Usage

Open `raven-pdf.html`, then drag a PDF in or use the open control. Pages appear as thumbnails on one side and a full view on the other. Pick a tool from the toolbar to annotate, use the thumbnail rail to reorganise pages, and export a new PDF with your changes baked in.

Common workflow:

- Open one or more PDFs (open a second to merge it in).
- Reorder, rotate, delete, or extract pages from the thumbnail rail (drag to reorder), or extract a whole page range (e.g. `1-3, 5`) as a new PDF.
- Annotate: highlight, draw freehand, draw directional arrows (`A`), add boxes, text notes, or images, or white‑out regions.
- Sign: draw or type a signature (press `S`), then drag it onto the page and resize.
- Navigate or author a **Bookmarks / Outline** tree in the sidebar (`Pages | Outline`), stamp rotated vector **Watermarks**, run client‑side **OCR** on scanned pages, or scrub document metadata in **Privacy**.
- Add page numbers to every page, choosing position, style, and starting number.
- Search text (including OCR‑recognized scanned pages), and zoom to read (50–300% plus fit‑to‑width).
- Export a PDF with your annotations, bookmarks, watermarks, signatures, and page numbers written into the file.

## Features

- Open, merge, split, insert pages (**blank pages** or **image‑to‑PDF pages**), and save PDFs.
- **Interactive PDF form filling (AcroForms)**: fill text inputs, multiline fields, checkboxes, radio groups, and dropdown menus directly on the page; save with live editable form fields preserved (single‑PDF exports) or toggle **Flatten** in the status bar to bake filled values permanently into static page graphics.
- **Selectable, movable, resizable, and editable annotations**: in `Select` (`V`) mode, click any placed highlight, arrow (`A`), box, pen stroke, text note, white‑out box, image, or signature to move it, nudge with arrow keys (`Shift` for 10 pt), duplicate (`⌘/Ctrl+D`), drag handles to resize, recolour from the palette, double‑click text/white‑out notes to edit, or press `Delete` to remove.
- **PDF Outlines / Bookmarks (`Pages | Outline`)**: reads existing nested PDF bookmark trees (named and explicit page destinations) for one‑click navigation, lets you add, rename, or remove bookmarks, and writes a real PDF `/Outlines` catalog dictionary into saved PDFs.
- **On‑demand client‑side OCR**: lazy‑loads `Tesseract.js` v5 only when you open **OCR**; recognizes scanned pages locally in your browser (English, Spanish, French, German, Portuguese, Italian), enables `⌘/Ctrl+F` search on scanned pages, exports `.txt`, and optionally embeds an invisible searchable text layer into the saved PDF (automatically omitting any OCR words inside redaction boxes).
- **Vector Watermarks & Metadata Privacy Scrubber**: stamp diagonal 45°, centred, top‑header, or bottom‑footer text watermarks (`CONFIDENTIAL`, `DRAFT`, `DO NOT COPY`, or custom text with opacity and colour controls), and inspect, edit, or completely scrub `Title`, `Author`, `Subject`, `Keywords`, `Creator`, `Producer`, `/Info`, `/PieceInfo`, and `/Metadata` XMP streams before sharing.
- **True destructive Redact tool (`R`)**: mark sensitive regions for redaction; on save, any redacted page is rasterized at high DPI with opaque black masks burned in and placed onto a brand‑new PDF page object, physically omitting the underlying PDF text streams, vector paths, and hidden bytes for that page.
- Page operations: reorder (drag), rotate, delete, insert blank/image pages, and extract single pages or page ranges (`1-3, 5, 8-10`), with **full Undo / Redo** (`⌘/Ctrl+Z`, `⇧⌘/Ctrl+Z`) across page operations, form edits, and annotations.
- Signatures (`S`): draw or type in black or blue ink, then place, move, and resize anywhere on the page.
- Page numbers: six positions, three styles (`1`, `1 of N`, `Page 1 of N`), configurable margin and starting number.
- **Save‑in‑place** (**⌘/Ctrl+S** saves directly back to the opened local PDF on supporting browsers; **⇧⌘/Ctrl+S** *Save As*, with download fallback) plus an unsaved‑changes tab‑close guard.
- Text search, zoom (50–300%) and fit‑to‑width, lazy page rendering, and light and dark themes.

## Limitations

- **"Edit text" (`X`) is white‑out‑and‑overlay, not underlying paragraph reflow.** Use **Redact (`R`)** (not white‑out) whenever underlying sensitive text must be permanently destroyed rather than covered.
- **Redacted pages become raster images.** Because true redaction replaces the page's content stream with a burned high‑DPI image to guarantee zero hidden text bytes remain, text on *redacted* pages is no longer selectable after saving (unredacted pages in the same document stay crisp vector PDFs).
- **OCR is loaded on demand and runs in WebAssembly.** The first OCR run downloads `Tesseract.js` and the selected language model from a public CDN; recognition accuracy depends on scan resolution and legibility.
- **Standard PDF text annotations use Helvetica (WinAnsi).** Common Unicode punctuation and accented Latin characters are supported, while non‑Latin scripts (CJK, Arabic, Devanagari) in typed text notes or watermarks fall back or strip unsupported glyphs unless placed as images.
- **XFA dynamic forms are not supported.** Standard AcroForm fields (text, checkboxes, radio buttons, dropdowns) work; proprietary Adobe LiveCycle / XFA XML forms do not.
- **Signatures are drawn images, not cryptographic digital signatures.** They look and print like an ink signature but carry no X.509 certificate; use dedicated signing services where legally certified PKI e‑signatures are required.
- Very large or high‑resolution PDFs are bounded by your browser's available memory.

## Technology

- **pdf.js 3.11.174** parses and renders PDF pages to the screen.
- **pdf‑lib 1.17.1** modifies the document, writes `/Outlines` and metadata policies, and draws vector annotations into the exported PDF.
- **Tesseract.js 5.1.1** *(loaded on demand only when OCR is used)* runs WebAssembly optical character recognition locally in the browser.
- Rendering uses HTML Canvas with annotation overlays in native PDF coordinate space.
- System font stack (no external fonts loaded).

## Security & privacy

- Fully client‑side. PDFs are read locally and never uploaded; the exported PDF is generated in the browser and downloaded directly.
- No backend, accounts, cookies, telemetry, or analytics.
- The only network activity is loading the two libraries from a public CDN on first open. To run offline, vendor them locally and update the `<script>` tags.
- No `localStorage` is used.

## File support

| | Formats |
|---|---|
| **Open / merge** | `.pdf` |
| **Export** | `.pdf` (with annotations flattened in); single‑page or page‑range extract to `.pdf` |

## License & usage clause

Original code: **GPL-3.0** (see the repository [`LICENSE`](../LICENSE)). Bundled libraries keep their own licenses: pdf.js and Tesseract.js are Apache‑2.0, and pdf‑lib is MIT (see the README license table). Provided **as is, without warranty**; verify important output and keep backups, especially before redacting or flattening. Not affiliated with or endorsed by Adobe; "PDF" is an open ISO 32000 standard and "Acrobat" is a trademark of Adobe Inc.
