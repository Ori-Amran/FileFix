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
FileX does not provide a conversion backend. The files selected by a visitor are processed locally in their browser and are not uploaded by the application to a FileX server. The application currently loads several third-party JavaScript/WASM libraries from jsDelivr when the page opens or when a conversion engine is needed. Therefore the browser contacts the CDN and the CDN may receive ordinary connection metadata (such as IP address, request time and requested resource). The app does not include analytics, advertising trackers, accounts, or server-side file storage.

The site host (GitHub Pages) also receives standard web-request metadata when the site is visited. This privacy description is not a promise that the browser, operating system, extensions, CDN or hosting provider cannot access information.

## Security limits
- This is a browser-side utility, not a certified secure file-processing environment.
- Use only files you are authorized to process. Avoid uploading highly confidential files to a device/browser you do not control.
- Current client-side safeguards limit selection to 20 files, 100 MB per file and 300 MB total; image processing is limited to 40 megapixels; audio/video inputs are limited to 150 MB; ZIP extraction is capped by entry count and declared uncompressed sizes.
- These limits reduce accidental resource exhaustion but do not eliminate malformed-file, parser, browser or decompression risks. Keep your browser updated.
- Files are held in browser memory during processing. Clear the queue and close the tab when finished.
- GitHub Pages does not let this project configure all HTTP response security headers. The app therefore cannot claim full server-header hardening.

## Third-party libraries
JSZip, pdf-lib, PDF.js, SheetJS, Mammoth and FFmpeg.wasm are loaded from jsDelivr. Review each upstream project's license and security advisories before changing versions. FFmpeg core is fetched from jsDelivr on first audio/video conversion.

## Legal
See [Privacy Policy](privacy.html) and [Terms of Use](terms.html). These are general informational documents, not legal advice.

## License
MIT. See [LICENSE](LICENSE).
