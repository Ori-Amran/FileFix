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
  await page.waitForFunction(()=>!!window.pdfjsLib,{timeout:15000});
  const documentSmoke=await page.evaluate(async()=>{const doc=await PDFLib.PDFDocument.create();const p=doc.addPage();p.drawText('FileX PDF smoke');const bytes=await doc.save();const parsed=await window.pdfjsLib.getDocument({data:bytes}).promise;const content=await (await parsed.getPage(1)).getTextContent();const text=content.items.map(x=>x.str).join(' ');const book=XLSX.utils.book_new();const sheet=XLSX.utils.aoa_to_sheet([['format','value'],['xlsx',42]]);XLSX.utils.book_append_sheet(book,sheet,'Test');const encoded=XLSX.write(book,{type:'array',bookType:'xlsx'});const decoded=XLSX.read(encoded,{type:'array'});const value=XLSX.utils.sheet_to_json(decoded.Sheets.Test,{header:1})[1][1];return {pdfVersion:window.pdfjsLib.version,pages:parsed.numPages,text,xlsxVersion:XLSX.version,xlsxValue:value};});
  if(documentSmoke.pages!==1||!documentSmoke.text.includes('FileX PDF smoke')||documentSmoke.xlsxValue!==42)throw new Error('PDF/XLSX browser smoke test failed: '+JSON.stringify(documentSmoke));
  console.log('Document conversion smoke test passed:',JSON.stringify(documentSmoke));
  const sample=fs.readFileSync(path.join(root,'tests','sample.mp4'));
  const result=await page.evaluate(async bytes=>{
    const ffmpeg=new window.FFmpegWASM.FFmpeg();
    const logs=[];
    ffmpeg.on('log',({message})=>{if(message)logs.push(message)});
    await ffmpeg.load({coreURL:new URL('./vendor/ffmpeg-core.js',location.href).href,wasmURL:new URL('./vendor/ffmpeg-core.wasm',location.href).href});
    await ffmpeg.writeFile('sample.mp4',new Uint8Array(bytes));
    const jobs=[
      ['AVI',['-hide_banner','-i','sample.mp4','-c:v','mpeg4','-q:v','5','-c:a','libmp3lame','-q:a','4','-y','sample.avi'],'sample.avi','RIFF'],
      ['MKV',['-hide_banner','-i','sample.mp4','-c:v','libx264','-preset','ultrafast','-crf','23','-c:a','aac','-b:a','128k','-y','sample.mkv'],'sample.mkv',null],
      ['MOV',['-hide_banner','-i','sample.mp4','-c:v','libx264','-preset','ultrafast','-crf','23','-c:a','aac','-b:a','128k','-y','sample.mov'],'sample.mov',null],
      ['FLV',['-hide_banner','-i','sample.mp4','-c:v','flv','-b:v','800k','-c:a','libmp3lame','-q:a','4','-f','flv','-y','sample.flv'],'sample.flv','FLV'],
      ['MPG',['-hide_banner','-i','sample.mp4','-c:v','mpeg2video','-q:v','5','-c:a','mp2','-f','mpeg','-y','sample.mpg'],'sample.mpg',null],
      ['TS',['-hide_banner','-i','sample.mp4','-c:v','mpeg2video','-q:v','5','-c:a','mp2','-f','mpegts','-y','sample.ts'],'sample.ts',null],
      ['3GP',['-hide_banner','-i','sample.mp4','-c:v','mpeg4','-q:v','5','-c:a','aac','-b:a','96k','-f','3gp','-y','sample.3gp'],'sample.3gp',null],
      ['WEBM',['-hide_banner','-i','sample.mp4','-c:v','libvpx','-deadline','realtime','-cpu-used','8','-c:a','libvorbis','-y','sample.webm'],'sample.webm',null],
      ['GIF',['-hide_banner','-i','sample.mp4','-an','-vf','fps=12,scale=64:-1','-loop','0','-y','sample.gif'],'sample.gif',null]
    ];
    const results=[];
    for(const [format,args,name,signatureExpected] of jobs){
      const code=await ffmpeg.exec(args);
      if(code!==0)throw new Error(format+' transcode exit code '+code+'; '+logs.slice(-10).join(' | '));
      const out=await ffmpeg.readFile(name);
      if(!(out instanceof Uint8Array)||out.length<100)throw new Error(format+' output is empty or too small');
      const signature=String.fromCharCode(...out.slice(0,4));
      if(signatureExpected&&(signatureExpected==='FLV'?signature.slice(0,3)!=='FLV':signature!==signatureExpected))throw new Error(format+' output signature mismatch: '+signature);
      results.push({format,bytes:out.length,signature});
      await ffmpeg.deleteFile(name);
    }
    await ffmpeg.deleteFile('sample.mp4');
    await ffmpeg.terminate();
    return results;
  },Array.from(sample));

  if(errors.length)throw new Error('Browser errors: '+errors.join(' | '));
  console.log('Browser FFmpeg smoke test passed:',JSON.stringify(result));
} finally {
  if(browser)await browser.close();
  server.close();
}
