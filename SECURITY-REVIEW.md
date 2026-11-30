# FileX — Security Review

Last reviewed: November 30, 2026

## Scope

This is a source-code and configuration review of the current static browser application. It is not a professional penetration test, an independent audit, or a guarantee that the application is vulnerability-free.

## Current security controls

- Selected file contents are processed in the browser; FileX does not provide a file-upload or conversion API.
- Runtime conversion libraries are vendored and served from the same origin.
- A Content Security Policy meta policy is present on the homepage and legal pages.
- The application applies device-memory-aware file caps, a 500 MB general queue cap, stricter media caps, image pixel limits, and ZIP extraction entry/size checks.
- Temporary object URLs are revoked when the page is closed or the user clears the result list.
- Output file names are normalized and escaped before being placed in the result UI.
- PDF.js is configured with isEvalSupported: false and enableXfa: false.
- Dependency audit is configured to fail the CI job when npm audit reports vulnerabilities.
- Browser smoke tests cover document conversion libraries and multiple video output formats.

## Important limitations and risks

1. Large media files: FFmpeg.wasm still receives whole input/output buffers in memory. Current caps are deliberately conservative (150–200 MB per audio/video file, based on reported device memory, and 250 MB combined). This is a controlled increase, not 1 GB support. Larger files require a different architecture such as OPFS/streaming or an explicitly consented server-side native FFmpeg service.
2. Browser parsing risk: PDF, DOCX, image, archive and media parsers process untrusted files. Size limits reduce exposure but do not eliminate parser vulnerabilities or denial-of-service risks.
3. ZIP extraction: Archive metadata checks are useful but are not a complete defense against every malformed archive or decompression bomb. Do not treat arbitrary archives as trusted.
4. HTTP response headers: GitHub Pages does not provide repository owners with arbitrary per-site response-header configuration. A CSP meta element cannot replace every HTTP security header (for example, HSTS, X-Content-Type-Options, or frame-ancestors).
5. No server-side analytics: GitHub Pages is static hosting. Aggregate conversion statistics require a separate endpoint/database and a privacy-policy update before activation.
6. License review: FFmpeg core is distributed under GPL-2.0-or-later in this build. Commercial distribution or a different licensing model requires a separate license review.

## CI checks

The repository workflow runs syntax checks, static assertions, browser smoke tests and an npm dependency audit. A passing result means those automated checks passed; it does not prove the absence of all vulnerabilities.

## Recommended next work

- Continue testing memory-aware limits on low-memory mobile devices and desktop browsers.
- Add tests for malformed PDFs, DOCX files, ZIP archives and very large files.
- Add a safe cancellation/cleanup path for long-running conversions.
- Expand PDF, image and tabular conversion coverage gradually; format support must be feature-tested in the browser.
- Consider a browser storage architecture based on OPFS for supported browsers, or a separately consented server-side conversion service for very large files.
- Add aggregate-only analytics through a separate backend only after choosing a provider and updating the privacy notice.
