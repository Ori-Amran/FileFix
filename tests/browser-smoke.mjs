import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '../.deps/node_modules/playwright/index.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.wasm':'application/wasm','.json':'application/json'};
const server = http.createServer((req,res)=>{
  const pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  const target = path.resolve(root, '.' + pathname);
  if (!target.startsWith(root + path.sep) && target !== root) { res.writeHead(403); return res.end(); }
  fs.readFile(target,(err,data)=>{
    if(err){res.writeHead(404);return res.end('not found');}
    res.writeHead(200,{'Content-Type':mime[path.extname(target)]||'application/octet-stream','Cache-Control':'no-store'});
    res.end(data);
  });
});
await new Promise(resolve=>server.listen(4173,'127.0.0.1',resolve));
let browser;
try {
  browser=await chromium.launch({headless:true,args:['--no-sandbox']});
  const page=await browser.newPage();
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await page.goto('http://127.0.0.1:4173/index.html',{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>!!window.FFmpegWASM?.FFmpeg,{timeout:15000});
  const sample=fs.readFileSync(path.join(root,'tests','sample.mp4'));
  const result=await page.evaluate(async bytes=>{
    const ffmpeg=new window.FFmpegWASM.FFmpeg();
    const logs=[];
    ffmpeg.on('log',({message})=>{if(message)logs.push(message)});
    await ffmpeg.load({coreURL:new URL('./vendor/ffmpeg-core.js',location.href).href,wasmURL:new URL('./vendor/ffmpeg-core.wasm',location.href).href});
    await ffmpeg.writeFile('sample.mp4',new Uint8Array(bytes));
    const code=await ffmpeg.exec(['-hide_banner','-i','sample.mp4','-c:v','mpeg4','-q:v','5','-c:a','libmp3lame','-q:a','4','-y','sample.avi']);
    if(code!==0)throw new Error('FFmpeg AVI transcode exit code: '+code+'; '+logs.slice(-8).join(' | '));
    const out=await ffmpeg.readFile('sample.avi');
    const signature=String.fromCharCode(...out.slice(0,4));
    await ffmpeg.deleteFile('sample.mp4');
    await ffmpeg.deleteFile('sample.avi');
    await ffmpeg.terminate();
    return {bytes:out.length,signature};
  },Array.from(sample));
  if(result.signature!=='RIFF'||result.bytes<100)throw new Error('AVI output did not look valid: '+JSON.stringify(result));
  if(errors.length)throw new Error('Browser errors: '+errors.join(' | '));
  console.log('Browser FFmpeg smoke test passed:',JSON.stringify(result));
} finally {
  if(browser)await browser.close();
  server.close();
}
