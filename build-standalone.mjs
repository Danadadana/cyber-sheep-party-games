import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {resolve} from 'node:path';
const root=import.meta.dirname;
const dataUrl=async(file,type)=>'data:'+type+';base64,'+(await readFile(resolve(root,'docs/assets',file))).toString('base64');
const routes={'index.html':'game-home.html','race.html':'cyber-sheep-prototype.html','count.html':'count-sheep-prototype.html'};
let css=await readFile(resolve(root,'docs/style.css'),'utf8');

let js=(await Promise.all(['engine.js','art.js','app.js'].map(f=>readFile(resolve(root,'docs',f),'utf8')))).join('\n').replace(/^import .*;\n/gm,'').replace(/^export /gm,'');
for(const [oldPath,newPath] of Object.entries(routes))js=js.replaceAll(oldPath,newPath);
js=js.replaceAll('assets/sheep-lab.svg',await dataUrl('sheep-lab.svg','image/svg+xml'));
// The QR source is assembled dynamically in the app template.
const raceQr=await dataUrl('race-qr.svg','image/svg+xml'),countQr=await dataUrl('count-qr.svg','image/svg+xml');
js=js.replace('assets/${page}-qr.svg',`\${page==='race'?'${raceQr}':'${countQr}'}`);
const favicon=await dataUrl('favicon.svg','image/svg+xml');
await mkdir(resolve(root,'deliverables'),{recursive:true});
for(const [route,filename] of Object.entries(routes)){
 const type=route==='index.html'?'home':route==='race.html'?'race':'count';
 const title=type==='home'?'Cyber Sheep｜互動遊戲實驗室':type==='race'?'Cyber Sheep 算力競速賽｜Cyber Sheep':'數羊不睡覺｜Cyber Sheep';
 const html=`<!doctype html>\n<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><link rel="icon" href="${favicon}"><style>${css}</style></head><body data-page="${type}"><div id="app"></div><script type="module">${js.replaceAll('</script','<\\/script')}</script></body></html>`;
 await writeFile(resolve(root,'deliverables',filename),html);
 console.log('Built '+filename);
}
