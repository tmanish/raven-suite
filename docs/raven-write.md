# Raven Write

A rich‑text word processor in a single HTML file — write, format, open, and export documents entirely in your browser.

→ Open the app: [`../raven-write.html`](../raven-write.html)

---

## Usage

Open `raven-write.html` in a browser and start typing on the page. Use the toolbar for formatting, the **File / Open** control to load an existing document, and **Export** to save your work in the format you need. Because nothing is stored permanently (see Security), **export before closing the tab** to keep your document.

Common workflow:

- Type or paste content directly onto the page.
- Format with the toolbar or standard shortcuts (⌘/Ctrl+B, I, U).
- Press ⌘/Ctrl+F for find & replace.
- Set the paper size and margins in **Page setup** before printing or exporting to PDF (Letter/A4/Legal/A5/Tabloid, portrait or landscape, margins Small 0.5" / Medium 1" / Large 1.5" or custom).
- Export to a real Word document (`.docx`), Word‑compatible `.doc`, HTML, Markdown, plain text, or PDF, or print directly.

## Features

- **High‑fidelity OOXML `.docx` round‑trip** (built directly on `JSZip`, with `mammoth.js` as a fallback): preserves headings, inline formatting, text colours, highlights/shading, font families and sizes, paragraph alignment, hyperlinks, blockquotes, code blocks, interactive checklists, tables (including header rows, colspans, and cell fill colours), resized embedded images, **numbered footnotes** (`word/footnotes.xml`), **margin comments** (`word/comments.xml` + comment ranges), page breaks, page size/orientation/margins, and running headers/footers/page numbers.
- **Full GitHub‑Flavored Markdown (`.md`) import & export**: opening a `.md` file parses headings, fenced code blocks, aligned pipe tables, blockquotes, interactive `- [x]` / `- [ ]` checklists, nested lists, links, images, inline code, strikethrough, horizontal rules, and `[^1]` footnotes into formatted editable content, and exports back to clean GFM Markdown.
- **Auto‑updating Table of Contents, Footnotes, and Margin Comments**: insert a live **Table of Contents** block generated from `H1`–`H3` headings (with inline refresh/remove controls), insert auto‑numbered **Footnotes** linked to the bottom notes section, and attach anchored **Margin Comments** (`⌥⌘M` / Comment button) with author attribution, resolve/reopen status, and bidirectional jump navigation.
- Familiar formatting: bold, italic, underline, strikethrough, superscript/subscript, text colour, and highlight — with 18 fonts including popular web fonts (Inter, Roboto, Open Sans, DM Sans, Lato, Montserrat, Poppins).
- Paragraph control: alignment (left/centre/right/justify), ordered and unordered lists, checklists (click a box to tick it off), indent/outdent, line spacing, and paragraph styles (headings, quotes, code blocks, body).
- **Floating contextual Table & Image controls**: click inside any table to insert/delete rows or columns, toggle a header row, shade cells, or delete the table; click any image to drag corner resize handles, snap to 25% / 50% / 75% / 100% width, align left/centre/right, or delete.
- **Page setup, running headers & footers, page numbers, and visual page‑break guides**: Letter, A4, Legal, A5, and Tabloid in portrait or landscape with custom margins, inline editable header/footer strips, page numbering (top‑right, bottom‑centre, bottom‑right) exported into both `.docx` (`PAGE`/`NUMPAGES` fields) and PDF, plus live multi‑page dashed break guides as your document grows.
- Find & replace (⌘/Ctrl+F), change case (UPPERCASE, lowercase, Title Case, Sentence case), and a live heading **Document outline** panel.
- **Save‑in‑place** (**⌘/Ctrl+S** writes directly back to an opened/saved `.docx`, `.html`, `.md`, or `.txt` file on supporting browsers; **⇧⌘/Ctrl+S** *Save As*, with export popover fallback) plus an unsaved‑changes tab‑close guard.
- Smart paste sanitization, spellcheck toggle, undo / redo, zoom (50–200%), live word / character / reading‑time counts, and light and dark themes.

## Limitations

- **Advanced Word features do not round‑trip.** Tracked changes (redline insertions/deletions), endnotes, multi‑section/multi‑column page layouts, floating text boxes, equations (OMML), and embedded OLE objects are not supported.
- **`.docx` export is a real Word file** (OOXML). The separate legacy `.doc` option remains for very old Word versions and is HTML packaged for Word, not a true binary `.doc` (and legacy binary `.doc` files cannot be opened directly — save them as `.docx` first).
- Checklist boxes are interactive in the editor, `.docx` round‑trip, and HTML export; in PDF/print output they appear in their current checked/unchecked state.
- **PDF export is render‑based.** Output is generated from the on‑screen layout with running headers, footers, and page numbers stamped onto each page, so very large documents export more slowly and pagination may differ slightly from Word's desktop layout engine.
- No real‑time collaboration and no `localStorage`/`IndexedDB` persistence (save or export to keep work).

## Technology

- Editing via the browser's native `contenteditable` rich‑text surface.
- **mammoth.js 1.6.0** — converts uploaded `.docx` files to HTML for editing.
- **html2pdf.js 0.10.1** — renders the document to PDF for export.
- **JSZip 3.10.1** *(loaded on demand)* — packages Office Open XML (`.docx`) exports.
- Web fonts (Google Fonts): Inter, Roboto, Open Sans, DM Sans, Lato, Montserrat, and Poppins.

## Security & privacy

- Fully client‑side. Documents you open are read locally and never uploaded; exports are produced in the browser and downloaded directly.
- No backend, accounts, cookies, telemetry, or analytics.
- The only network activity is loading the libraries and the fonts from public CDNs on first open (plus JSZip on demand when exporting `.docx`). To run offline, vendor those files locally and update the `<script>`/`<link>` tags (and the `ensureJSZip` URL).
- No `localStorage` is used — closing the tab discards unsaved work.
- Pasted or imported HTML is rendered in your browser tab; only open content you trust.

## File support

| | Formats |
|---|---|
| **Open** | `.docx`, `.doc`*, `.html`, `.txt`, `.md` |
| **Export** | `.docx` (OOXML), `.doc`* (Word‑compatible HTML), `.html`, `.md`, `.txt`, PDF, Print |

\* `.doc` here means HTML packaged for Word compatibility, not the legacy binary format.

## License & usage clause

Original code: **GPL-3.0** (see the repository [`LICENSE`](../LICENSE)). Bundled libraries and fonts keep their own licenses (see the README license table). Provided **as is, without warranty**; verify important output and keep backups. Not affiliated with or endorsed by Microsoft; "Word" and "Office" are trademarks of Microsoft Corporation, used here only to describe compatibility.
