# Raven Sheets

A spreadsheet in a single HTML file — enter data, write formulas, style cells, and open/export real spreadsheet files, all in your browser.

→ Open the app: [`../raven-sheets.html`](../raven-sheets.html)

---

## Usage

Open `raven-sheets.html` and work in the grid. Type values or `=formulas` into cells, use the toolbar to style and structure, and add sheets with the tabs at the bottom. Open existing spreadsheets with the open control and export with the export control. **Export to keep your work**, since nothing is stored permanently.

Common workflow:

- Enter data or formulas (start a formula with `=`).
- Insert/delete rows and columns, resize columns, and sort ranges.
- Style cells: 12 popular fonts (Arial, Helvetica, Verdana, Georgia, Times New Roman, Courier New, Inter, Roboto, Open Sans, Lato, Montserrat, Poppins), bold/italic/underline, colours, alignment, and number presentation.
- Use multiple sheets via the tabs.
- Copy/paste to and from other apps as TSV.
- Open `.xlsx`/`.csv`, or export `.xlsx`/`.csv`.

## Features

- **Virtualized high‑capacity grid** supporting up to **20,000 rows × 100 columns** per sheet at 60 fps, with multi‑sheet tabs and **Freeze Panes** (top row, first column, or both).
- **Formula engine with 50+ functions**, recursive‑descent parser, **cross‑sheet references** (`Sheet2!A1`, `'Q4 Data'!A1:B10`), and circular‑reference (`#CYCLE`) detection across sheets — including **VLOOKUP, INDEX, MATCH, IFERROR, SUMIF/SUMIFS, COUNTIF/COUNTIFS, AVERAGEIF/AVERAGEIFS, MEDIAN, SMALL/LARGE, SUBSTITUTE, FIND/SEARCH, TEXTJOIN, RAND/RANDBETWEEN**.
- **Relative, absolute, and mixed references** (`A1`, `$A$1`, `$A1`, `A$1`) that shift automatically when inserting/deleting rows or columns, copying and pasting cells internally, renaming sheet tabs, or dragging the **corner fill handle** (which also extrapolates numeric and numbered‑label series).
- **Workbook Named Ranges & Find/Replace (`⌘/Ctrl+F`)**: define reusable workbook‑level names (such as `TaxRate` or `Revenue` pointing to `Sheet1!$B$2:$B$50`) directly inside formulas (`=SUM(Revenue)*TaxRate`) with SheetJS `.xlsx` `Workbook.Names` round‑trip, and search or replace across displayed values or raw formulas in the active sheet or all sheets.
- **Merge Cells, Text Wrap, and Data Validation dropdowns**: merge and unmerge rectangular cell ranges (`ws['!merges']` preserved on `.xlsx` open and save), toggle multi‑line text wrapping, and attach dropdown validation lists (`Pending, Approved, Paid`) with an inline cell picker and optional strict invalid‑entry rejection.
- **Pivot Summary Builder & standalone Chart SVG/PNG export**: generate cross‑tabulated summary sheets (`Row × Column` grouped by `SUM`, `COUNT`, `AVERAGE`, `MIN`, or `MAX` with row, column, and grand totals), and export any floating **Bar, Line, or Pie** chart card directly as a standalone `.svg` or 2× `.png` image.
- **Column Auto‑Filter** (searchable distinct‑value checklists on header cells) and **Conditional Formatting** rules (greater than, less than, equals, contains text, and automatic color scales).
- Cell styling (12 fonts, bold/italic/underline, text & fill colours, alignment, number/currency/percent formatting), column resizing, and range sort.
- **Save‑in‑place** (**⌘/Ctrl+S** writes back to an opened/saved local `.xlsx` or `.csv` via the File System Access API; **⇧⌘/Ctrl+S** *Save As*, with clean download fallback) plus an unsaved‑changes tab‑close guard.
- Undo / redo, TSV copy/paste with Excel and Google Sheets, and light and dark themes.

## Limitations

- **A practical subset of Excel's functions** (50+ common ones), not the full library. Approximate‑match VLOOKUP/MATCH assume sorted data, as in Excel.
- **Dynamic array/spill formulas are not supported**, and pivot summaries generate clean static cross‑tabulated summary sheets rather than live Excel PivotCache XML objects.
- Charts are native Raven Sheets floating SVG overlays (exportable directly to standalone `.svg` and 2× `.png`); they are not written into exported `.xlsx` drawing XML (nor imported from Excel chart objects).
- On `.xlsx` import, cell values, formulas, merged cell ranges, workbook named ranges, and column widths come through (up to 20,000 × 100 per sheet); workbook macros (VBA), Excel PivotCaches, and complex Excel cell styles do not round‑trip.

## Technology

- **SheetJS (xlsx) 0.18.5** — reads and writes `.xlsx`/`.xls`/`.csv`/`.tsv`.
- A custom in‑app formula parser/evaluator (recursive descent, with dependency and cycle handling).
- System font stack for the interface; the six web fonts in the cell-font picker load from Google Fonts.

## Security & privacy

- Fully client‑side. Spreadsheets you open are read locally and never uploaded; exports are produced in the browser and downloaded directly.
- No backend, accounts, cookies, telemetry, or analytics.
- The only network activity is loading the SheetJS library and the Google Fonts stylesheet from public CDNs on first open. To run offline, vendor them locally and update the `<script>`/`<link>` tags.
- No `localStorage` is used.

## File support

| | Formats |
|---|---|
| **Open** | `.xlsx`, `.xls`, `.csv`, `.tsv` |
| **Export** | `.xlsx`, `.csv` |

## License & usage clause

Original code: **GPL-3.0** (see the repository [`LICENSE`](../LICENSE)). SheetJS (community edition) is distributed under Apache‑2.0 (see the README license table). Provided **as is, without warranty**; verify calculations and keep backups before relying on any spreadsheet for decisions. Not affiliated with or endorsed by Microsoft; "Excel" is a trademark of Microsoft Corporation, used here only to describe compatibility.
