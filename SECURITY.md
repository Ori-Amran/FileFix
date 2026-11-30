# Security Policy

## Supported version
Security fixes are applied to the latest version published on the default branch and deployed through GitHub Pages.

## Reporting a vulnerability
Please do not publish exploit code, private files, or sensitive personal information in a public issue. Use GitHub's private vulnerability reporting feature for this repository if it is enabled. If private reporting is unavailable, open a minimal issue asking for a private contact channel without including exploit details.

## Scope and limitations
FileX is a static browser application. It does not operate a server-side file conversion API or store user-selected files. The app loads pinned third-party JavaScript and WebAssembly libraries from jsDelivr; vulnerabilities in those dependencies may affect users. GitHub Pages hosting and CDN infrastructure are outside this project's control.

## Responsible disclosure
Please provide the affected URL or file, browser and operating system, impact, and reproducible steps. Allow reasonable time for a fix before public disclosure. Do not test against other users or upload real personal/confidential data.

## Design notes
- Conversion files are read through the browser File API and processed in browser memory.
- Runtime JavaScript and WebAssembly dependencies are pinned and served from this repository's same origin; no runtime CDN loader is intended.
- The app applies client-side size/count limits and uses a restrictive Content Security Policy meta element. GitHub Pages does not provide this repository with arbitrary response-header configuration; a meta CSP cannot replace all HTTP security headers.
- FFmpeg.wasm is a complex parser for untrusted media. Do not treat local processing as a security sandbox. Keep dependencies updated and avoid sensitive files on shared devices.
- Static CI checks do not replace manual code review, fuzzing, or a professional penetration test.
