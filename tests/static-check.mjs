import fs from 'node:fs';
import assert from 'node:assert/strict';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const html = read('index.html');
const app = read('app.js');
const sw = read('sw.js');
const privacy = read('privacy.html');
const terms = read('terms.html');
const legalScript = read('legal.js');

assert.match(html, /Content-Security-Policy/,"CSP meta policy missing");
assert.match(html, /href="privacy\.html"/,"Privacy policy link missing");
assert.match(html, /href="terms\.html"/,"Terms link missing");
assert.match(html, /id="faq"/,"Homepage FAQ section missing");
assert.doesNotMatch(html, /<script[^>]+src=["']https?:/i,'External script source found');
assert.doesNotMatch(html, /cdn\.jsdelivr\.net|fonts\.googleapis\.com/i,'External CDN/font URL found in HTML');
assert.doesNotMatch(app, /https?:\/\//i,'External runtime URL found in app.js');
assert.match(app, /FFmpegWASM\?\.FFmpeg/,'New local FFmpeg UMD API not used');
assert.match(app, /vendor\/ffmpeg-core\.wasm/,'Local FFmpeg WASM core path missing');
assert.match(app, /ensurePdfJs\(\)/,'PDF.js load readiness check missing');
assert.match(html, /vendor\/pdf-loader\.js/,'Local PDF.js module loader missing');
for (const fmt of ['MP4','AVI','MKV','MOV','FLV','MPG','TS','3GP','WEBM','GIF','MP3','WAV','OGG','FLAC','M4A','AAC']) {
  assert.ok(app.includes(fmt), 'Missing conversion format: ' + fmt);
}
assert.match(app, /DEVICE_GB/,'Memory-aware limits missing');
assert.match(app, /MAX_TOTAL_BYTES=500\*MB/,'New general queue cap missing');
assert.match(app, /MEDIA_TOTAL_BYTES=250\*MB/,'Dedicated media aggregate cap missing');
assert.match(app, /AVIF/,'AVIF image output missing');
assert.match(app, /Rotate pages 90°/,'PDF page rotation option missing');
assert.match(app, /TSV/,'TSV data conversion missing');
assert.match(app, /pagehide/,'Temporary download URLs are not cleaned up on page exit');
assert.match(app, /100\*1024\*1024/,'ZIP per-entry extraction safety cap missing');
assert.match(sw, /vendor\/814\.ffmpeg\.js/,'Service worker does not precache FFmpeg worker chunk');
assert.match(sw, /cache\.put\(e\.request/,'Service worker does not cache same-origin runtime assets');
assert.doesNotMatch(sw, /vendor\/ffmpeg-core\.wasm/,'Large FFmpeg core should load lazily, not on every first visit');
assert.match(sw, /vendor\/pdf-worker\.js/,'Service worker does not precache PDF worker');
assert.ok(!fs.existsSync(new URL('../vendor/pdf.min.js', import.meta.url)), 'Legacy vulnerable PDF.js bundle remains');
assert.ok(!fs.existsSync(new URL('../vendor/pdf.worker.min.js', import.meta.url)), 'Legacy vulnerable PDF.js worker remains');
for (const p of ['vendor/pdf-loader.mjs','vendor/pdf.min.mjs','vendor/pdf.worker.min.mjs']) assert.ok(!fs.existsSync(new URL('../' + p, import.meta.url)), 'Obsolete PDF.js module file remains: ' + p);
assert.match(privacy, /אינו שולח את תוכן הקבצים לשרת FileX/,'Hebrew privacy statement missing');
assert.match(privacy, /FileX application code does not send the contents/,'English privacy statement missing');
assert.match(terms, /תנאי שימוש/,'Hebrew terms missing');
assert.match(terms, /Terms of Use/,'English terms missing');
assert.match(privacy, /No aggregate usage data is currently sent/,'Privacy policy must explicitly state that usage statistics are disabled');
assert.match(privacy, /If advertising, measurement/,'Privacy policy must describe future advertising disclosure');
assert.match(legalScript, /filex-lang/,'Legal language preference is not shared with homepage');
assert.match(app, /localStorage\.setItem\('filex-lang'/,'Homepage language preference is not persisted');
for (const p of ['vendor/jszip.min.js','vendor/pdf-lib.min.js','vendor/pdf-loader.js','vendor/pdf-module.js','vendor/pdf-worker.js','vendor/xlsx.full.min.js','vendor/mammoth.browser.min.js','vendor/ffmpeg.js','vendor/814.ffmpeg.js','vendor/ffmpeg-core.js','vendor/ffmpeg-core.wasm']) {
  assert.ok(fs.existsSync(new URL('../' + p, import.meta.url)), 'Missing vendored dependency: ' + p);
}
console.log('FileX static security/smoke checks passed.');
