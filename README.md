# FileFix 1.1

Free, bilingual (Hebrew/English), privacy-first file conversion tools that run in the browser.

## Features

- **Images:** PNG, JPEG and WEBP export (browser Canvas).
- **PDF:** merge multiple PDFs, split a PDF into one-page files, extract selectable text to TXT (pdf-lib + PDF.js).
- **Documents:** DOCX to TXT/HTML/Markdown and text-based TXT/HTML/Markdown conversions (Mammoth extracts DOCX text; this is not a layout-preserving Word exporter).
- **Data:** CSV, JSON, XML, XLSX and XLS conversion (SheetJS; first worksheet is used for spreadsheet input).
- **Archives:** create ZIP and extract ZIP (JSZip).
- **Audio/video:** FFmpeg.wasm conversions to MP3, WAV, OGG, FLAC, M4A, MP4, WEBM and GIF.
- Responsive Hebrew RTL and English LTR UI; light/dark theme; optional PWA shell cache.

## Run locally

Open `index.html` from a local web server (recommended), for example:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to GitHub Pages

Upload the contents of this folder to the repository root, commit to `main`, then configure **Settings → Pages → Deploy from a branch → main → /(root)**.

## Privacy and network behavior

Selected files are processed in the browser and are not uploaded to a FileFix backend. The application downloads open-source JavaScript/WASM libraries from public CDNs when the page loads or when a conversion engine is first used. Those library requests require internet access. The website host and CDN can receive ordinary connection metadata; the files selected for conversion are not sent to them by this app.

## Important limitations

- FFmpeg.wasm is a large first-time download and video conversions can be slow or memory-intensive. Some codecs/containers may not be supported by the bundled FFmpeg build or browser.
- FFmpeg's single-thread browser build is used; no SharedArrayBuffer or cross-origin isolation is required.
- PDF text extraction works for text-based PDFs, not scanned pages. OCR is not included.
- PDF split creates one output PDF per page; it does not yet accept custom page ranges.
- DOCX conversion extracts text and does not preserve Word layout, tables, images or formatting.
- Spreadsheet conversion uses the first worksheet only.
- 3D model conversion is listed as a future feature and is not enabled in this release.
- No server-side conversion, account system, analytics or file storage is included.

## Dependencies (loaded from CDN)

JSZip, pdf-lib, PDF.js, SheetJS, Mammoth, FFmpeg.wasm and FFmpeg core. Review their respective licenses and versions before commercial redistribution.

## License

MIT. See [LICENSE](LICENSE).
