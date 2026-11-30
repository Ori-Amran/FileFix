# FileX

Free bilingual (Hebrew/English) file conversion tools running in your browser.

## What it does
- Images: PNG, JPEG and WEBP using the browser canvas.
- PDF: merge, split and extract selectable text.
- Documents: DOCX text extraction and TXT/HTML/Markdown conversion.
- Data: CSV, JSON, XML, XLSX and XLS (first worksheet).
- Archives: create and extract ZIP.
- Audio/video: FFmpeg.wasm conversions. The FFmpeg engine is downloaded on first use.

## Run locally
Serve this directory over HTTP (for example `python -m http.server 8000`) and open `http://localhost:8000`.

## Deployment
GitHub Pages → Settings → Pages → Deploy from branch → main → /(root).

## Privacy and network requests
FileX does not provide a conversion backend. The files selected by a visitor are processed locally in their browser and are not uploaded by the application to a FileX server. The application loads pinned JavaScript/WASM libraries from the repository itself. Conversion engines do not require third-party CDN requests at runtime. GitHub Pages still receives standard website request metadata. The app does not include analytics, advertising trackers, accounts, or server-side file storage.

The site host (GitHub Pages) also receives standard web-request metadata when the site is visited. This privacy description is not a promise that the browser, operating system, extensions, CDN or hosting provider cannot access information.

## Security limits
- This is a browser-side utility, not a certified secure file-processing environment.
- Use only files you are authorized to process. Avoid uploading highly confidential files to a device/browser you do not control.
- Current client-side safeguards limit selection to 20 files, 100 MB per file and 300 MB total; image processing is limited to 40 megapixels; audio/video inputs are limited to 100 MB; ZIP extraction is capped by entry count and declared uncompressed sizes.
- These limits reduce accidental resource exhaustion but do not eliminate malformed-file, parser, browser or decompression risks. Keep your browser updated.
- Files are held in browser memory during processing. Clear the queue and close the tab when finished.
- GitHub Pages does not let this project configure all HTTP response security headers. The app therefore cannot claim full server-header hardening.

## Third-party libraries
JSZip, pdf-lib, PDF.js 5.6.205, SheetJS 0.20.3, Mammoth 1.11.0 and FFmpeg.wasm are vendored under `vendor/` by the GitHub Actions dependency workflow. Original license files are retained in `vendor/licenses/`. Review upstream licenses and advisories before upgrading.

## Legal
See [Privacy Policy](privacy.html) and [Terms of Use](terms.html). These are general informational documents, not legal advice.

## License
MIT. See [LICENSE](LICENSE).

## Local dependencies and media conversion
The `Vendor dependencies` workflow downloads pinned packages and commits browser-ready files into `vendor/`. Video/audio conversion uses a single-thread FFmpeg.wasm core hosted on the same origin, avoiding cross-origin workers and the SharedArrayBuffer requirement of multithread builds. Available output formats: MP4, AVI, MKV, MOV, FLV, MPG, TS, 3GP, WEBM, GIF, MP3, WAV, OGG, FLAC, M4A and AAC. Actual codec support depends on the bundled FFmpeg build and source file.

## Automated checks
The GitHub Actions workflow runs JavaScript syntax checks and static security assertions, then reports dependency audit findings. These are smoke checks, not a penetration test or a guarantee that all dependencies are vulnerability-free.

## Local dependencies and media conversion
The `Vendor dependencies` GitHub Actions workflow downloads pinned packages and commits browser-ready files into `vendor/`. Video/audio conversion uses a single-thread FFmpeg.wasm core hosted on the same origin, avoiding cross-origin workers and the SharedArrayBuffer requirement of multithread builds. Available output formats: MP4, AVI, MKV, MOV, WEBM, GIF, MP3, WAV, OGG, FLAC, M4A and AAC. Actual codec support depends on the bundled FFmpeg build and source file.

## Automated checks
The GitHub Actions workflow runs JavaScript syntax checks and static security assertions, then reports dependency audit findings. These are smoke checks, not a penetration test or a guarantee that all dependencies are vulnerability-free.
