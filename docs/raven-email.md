# Raven Email

An HTML and `.eml` email workstation in a single HTML file: build properly packaged `.eml` messages from HTML (with inlined CSS, embedded CID images, plain‑text MIME fallbacks, and file attachments), or open and unpack existing `.eml` files directly in your browser.

→ Open the app: [`../raven-email.html`](../raven-email.html)

---

## Usage

Open `raven-email.html`. The do's and don'ts of email HTML are shown up front (step 1), before you upload — read them, because email clients are far stricter than browsers. Then provide your HTML, set the headers, review the live preview and report, and export an `.eml` file you can open, test, or send from a real mail client.

Common workflow:

- Review the email‑HTML guidance shown before upload.
- Provide your HTML email design.
- Let the app inline your CSS and embed images (see Features).
- Fill in From / To / Subject (Subject auto‑fills from the document `<title>`).
- Check the live preview and the colour‑coded report.
- Optionally mark it as an unsent draft, then export `.eml`.

## Features

- **Open and unpack existing `.eml` files.** Full RFC 822 / MIME multipart parser (`multipart/mixed`, `multipart/related`, `multipart/alternative`, RFC 2047 `=?UTF-8?B?...?=` and `=?UTF-8?Q?...?=` encoded headers, `quoted‑printable` UTF‑8 and `base64` decoding) restores `From`, `To`, `Cc`, `Bcc`, `Reply‑To`, `Subject`, `X‑Unsent` draft state, inline `cid:` images, plain‑text fallback, and downloadable file attachments for inspection or re‑editing.
- **Real CSS inlining via the CSS Object Model.** Styles are resolved in true cascade order; existing inline styles win, and `@media` queries and pseudo‑classes are preserved in a retained `<style>` block (since they can't be inlined).
- **Email client CSS & deliverability compatibility linter.** Audits your HTML for Outlook Desktop, Gmail, and Apple Mail hazards including Flexbox/Grid layout, CSS positioning, inline `<svg>`, `<img>` tags missing `alt` or explicit `width`, CSS background images missing fallback colours, and Gmail's **102 KB** HTML clipping threshold.
- **Plain‑text MIME fallback (`multipart/alternative`) & File Attachments (`multipart/mixed`).** Automatically generates a clean `text/plain` companion part (preserving headings, expanded link URLs, lists, and image alt text, editable in the **Plain text** tab) and lets you attach regular files (PDFs, `.ics` invites, archives, images) alongside inline CID graphics.
- **CID image embedding & optional remote‑image download.** `data:` URI images convert into inline MIME attachments referenced by Content‑ID so Outlook renders them cleanly; relative image paths can be matched and attached by filename.
- **Desktop / Mobile (375 px) live preview, Plain‑text editor, and HTML source tab** (paste raw HTML directly without creating a file first), plus From / To / Cc / Bcc / Reply‑To / Subject headers and `X‑Unsent` draft toggle.
- **Save‑in‑place** (**⌘/Ctrl+S** writes directly to an opened or saved `.eml` file handle via the File System Access API; **⇧⌘/Ctrl+S** *Save As*, **⌘/Ctrl+O** open `.html` or `.eml`, with download fallback) plus an unsaved‑changes tab‑close guard.
- Light and dark themes.

## Limitations

- **`.msg` (Outlook) is not supported.** It is a proprietary OLE/binary format that cannot be written reliably in a browser. The app exports `.eml`, which Outlook opens natively — then *Save As → .msg* inside Outlook if you specifically need that format.
- **Remote image download is subject to CORS.** Servers that block cross‑origin requests will prevent their images from being embedded.
- **Email clients vary widely.** Even a correctly built email can render differently across Outlook, Gmail, Apple Mail, and others; always test in your target clients.
- Some CSS that cannot be inlined is moved into a retained `<style>` block, which not every client honours equally.

## Technology

- **No external libraries.** This app uses only native browser APIs.
- The browser's **CSS Object Model (CSSOM)** for accurate cascade resolution, the **DOM** for parsing/transforming the HTML, and standard MIME assembly for the `.eml` output.
- System font stack (no external fonts loaded).

## Security & privacy

- The most self‑contained app in the suite: it loads **no external scripts and no external fonts**.
- Fully client‑side. Your HTML and images are processed locally and never uploaded; the `.eml` is generated in the browser and downloaded directly.
- The **only** time it touches the network is if you explicitly use the optional "download remote images" feature, which fetches the image URLs you referenced in your email.
- No backend, accounts, cookies, telemetry, analytics, or `localStorage`.
- It renders your email HTML in the browser tab for preview; only process content you trust.

## File support

| | Formats |
|---|---|
| **Input** | `.html` / `.htm` (uploaded or pasted), `.eml` (RFC 822 / MIME unpack & edit) |
| **Export** | `.eml` (RFC 822 / MIME with `multipart/mixed`, `multipart/alternative`, and `multipart/related`), individual extracted attachments |

## License & usage clause

Original code: **GPL-3.0** (see the repository [`LICENSE`](../LICENSE)). No third‑party runtime libraries are bundled. Provided **as is, without warranty**; always test exported emails in your target clients before sending at scale. Not affiliated with or endorsed by Microsoft; "Outlook" is a trademark of Microsoft Corporation, used here only to describe compatibility.
