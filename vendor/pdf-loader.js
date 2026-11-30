import * as pdfjsLib from './pdf-module.js';
try {
  pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('./pdf-worker.js', import.meta.url).href;
  window.pdfjsLib = pdfjsLib;
  window.dispatchEvent(new Event('filex-pdfjs-ready'));
} catch (error) {
  console.error('FileX PDF.js initialization failed', error);
  window.dispatchEvent(new Event('filex-pdfjs-error'));
}
