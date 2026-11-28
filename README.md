# FileFix

**Free, privacy-first, browser-based file conversion toolkit.** Hebrew and English UI, RTL/LTR support, responsive layout, and GitHub Pages deployment.

## Current working features

- **Images:** JPG/JPEG, PNG and WEBP conversion using the browser Canvas API. Transparency is preserved for PNG/WEBP; JPEG gets a white background.
- **PDF:** Merge multiple PDF files using PDF-Lib.
- **Documents:** DOCX to TXT (Mammoth), TXT/MD/HTML text wrapping conversions.
- **Data:** CSV, JSON, XML and XLSX/XLS conversions (first worksheet for spreadsheets).
- **Archives:** Create ZIP archives and extract ZIP contents (JSZip).
- **Audio:** Decode browser-supported audio formats and export PCM WAV using Web Audio.

## Planned / not yet implemented

Video transcoding, advanced audio codecs, PDF text extraction/splitting, Office layout-preserving conversions, RAR/7Z extraction, SVG/HEIC conversion, and 3D model conversion are **not** implemented in this initial release. The UI marks future categories accordingly. Browser codec and memory support varies.

## Run locally

No build step is required.

1. Download or clone this repository.
2. Open `index.html` in a modern browser, or serve the folder with a static server:
   ```bash
   python -m http.server 8000
   ```
3. Visit `http://localhost:8000`.

The libraries are loaded from public CDNs, so an internet connection is needed for PDF, ZIP, spreadsheet and DOCX features. Image, basic text and browser-supported audio processing run locally.

## Deploy to GitHub Pages

1. Create a GitHub repository named `FileFix`.
2. Upload the contents of this folder to the repository root.
3. In **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`.
4. Save and wait for GitHub Pages to publish the site.

## Privacy

FileFix processes selected files in the browser. It does not upload files to a FileFix backend because there is no backend. Third-party libraries are loaded from CDNs; the browser makes network requests to those providers to download the library code. Do not use this build for highly sensitive documents if you require a fully offline supply chain. A future self-hosted release can bundle and pin dependencies.

## Security notes

- Do not open files from untrusted sources unless you trust your browser and the relevant parsing library.
- ZIP extraction does not execute extracted files, but extracted files may still be unsafe to open.
- Large files may exhaust browser memory.
- Always keep the original file; conversion can alter formatting or metadata.

## License

MIT. See [LICENSE](LICENSE).

## Contributions

Issues and pull requests are welcome. Please include a minimal sample file (with no personal data) and browser details when reporting a conversion problem.
