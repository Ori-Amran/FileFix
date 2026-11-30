# Third-party software notices

FileX includes third-party browser libraries. Their licenses apply to those components and are not replaced by the repository's MIT license.

| Component | Version | License |
|---|---:|---|
| JSZip | 3.10.1 | MIT |
| pdf-lib | 1.17.1 | MIT |
| PDF.js | 3.11.174 | Apache-2.0 |
| SheetJS Community Edition | 0.18.5 | Apache-2.0 |
| Mammoth | 1.8.0 | BSD-2-Clause |
| @ffmpeg/ffmpeg | 0.12.10 | MIT |
| @ffmpeg/core | 0.12.10 | GPL-2.0-or-later |

The exact license texts distributed with the installed packages are copied into `vendor/licenses/` by the dependency workflow. The full GPL-2.0-or-later text is also included at `vendor/licenses/GPL-2.0-or-later.txt`.

## FFmpeg source and license

The FFmpeg WebAssembly core is distributed under GPL-2.0-or-later. The project must preserve the corresponding license and source availability obligations when redistributing this binary. The upstream package is available at:

- https://www.npmjs.com/package/@ffmpeg/core/v/0.12.10
- https://github.com/ffmpegwasm/ffmpeg.wasm
- https://github.com/ffmpegwasm/ffmpeg.wasm-core
- https://ffmpeg.org/

The FFmpeg core is a separately licensed component. Do not describe the entire distributed application as MIT-only. Review the package's full license and corresponding-source requirements before commercial distribution or relicensing.
