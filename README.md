# FileX

Free bilingual (Hebrew/English) file conversion tools running in your browser.

## What it does
- Images: PNG, JPEG and WEBP using the browser canvas.
- PDF: merge, split and extract selectable text.
- Documents: DOCX text extraction and TXT/HTML/Markdown conversion.
- Data: CSV, JSON, XML, XLSX and XLS (first worksheet).
- Archives: create and extract ZIP.
- Audio/video: FFmpeg.wasm conversions. The video engine is downloaded on first media conversion and cached locally.

## Run locally
Serve this directory over HTTP (for example `python -m http.server 8000`) and open `http://localhost:8000`.

## Deployment
GitHub Pages → Settings → Pages → Deploy from branch → main → /(root).

## Privacy and network requests
FileX does not provide a conversion backend. Files selected by a visitor are processed locally in their browser and are not uploaded by the application to a FileX server. Pinned JavaScript/WASM libraries are served from this repository; runtime conversion does not require third-party CDN requests. GitHub Pages still receives ordinary website request metadata. The app does not include analytics, advertising trackers, accounts, or server-side file storage.

## Security limits
- This is a browser-side utility, not a certified secure file-processing environment.
- Use only files you are authorized to process. Avoid highly confidential files on shared or untrusted devices.
- Client-side safeguards limit selection to 20 files, 100 MB per file and 300 MB total; image processing is limited to 40 megapixels; audio/video inputs are limited to 100 MB; ZIP extraction is capped by entry count and declared uncompressed sizes.
- These limits reduce accidental resource exhaustion but do not eliminate malformed-file, parser, browser or decompression risks. Keep your browser updated.
- Files are held in browser memory during processing. Clear the queue and close the tab when finished.
- GitHub Pages does not let this project configure all HTTP response security headers. The app therefore cannot claim full server-header hardening.

## Third-party libraries
JSZip, pdf-lib, PDF.js 6.2.108, SheetJS 0.20.3, Mammoth 1.11.0 and FFmpeg.wasm are vendored under `vendor/` by the GitHub Actions dependency workflow. Original license files are retained in `vendor/licenses/`. See [third-party notices](THIRD-PARTY-NOTICES.md).

## Media conversion
Video outputs: MP4, AVI, MKV, MOV, FLV, MPG, MPEG-TS, 3GP, WEBM and GIF. Audio outputs: MP3, WAV, OGG, FLAC, M4A and AAC. Actual codec support depends on the bundled FFmpeg build and source file. The first video/audio conversion downloads the roughly 32 MB engine from the same origin; it is then cached by the service worker.

## Automated checks
GitHub Actions runs JavaScript syntax checks, static security assertions, Chromium browser tests for PDF/XLSX and media conversion, and an npm dependency audit. These are smoke checks, not a penetration test or a guarantee that all dependencies are vulnerability-free.

## Legal
See [Privacy Policy](privacy.html) and [Terms of Use](terms.html). These are general informational documents, not legal advice.

## License
The FileX project code is MIT-licensed; see [LICENSE](LICENSE). Third-party components retain their own licenses. In particular, the bundled FFmpeg core is GPL-2.0-or-later; review [third-party notices](THIRD-PARTY-NOTICES.md) before commercial redistribution or relicensing.
